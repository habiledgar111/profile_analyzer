const { getGithubUser } = require("../service/github.service.js");

async function authRoute(fastify) {
  fastify.get("/", async (request, reply) => {
    reply.type("text/html");

    return `
      <html>
        <body>

          <h1>
            Github OAuth Login
          </h1>

          <a href="/auth/github/login">
            <button>
              Login Github
            </button>
          </a>

        </body>
      </html>
    `;
  });

  fastify.get(
    "/api/auth/callback",

    async function (request, reply) {
      const token =
        await fastify.githubOAuth2.getAccessTokenFromAuthorizationCodeFlow(
          request,
        );

      const response = await fetch("https://api.github.com/user", {
        headers: {
          Authorization: `Bearer ${token.token.access_token}`,
        },
      });

      const user = await response.json();

      request.session.user = {
        id: user.id,
        login: user.login,
        avatar: user.avatar_url,
      };

      request.session.accessToken = token.token.access_token;

      return {
        login: user.login,
        id: user.id,
        avatar: user.avatar_url,
      };
    },
  );

  fastify.get("/api/auth/logout", async function (request, reply) {
    request.session.destroy();

    reply.clearCookie("sessionId");

    return {
      message: "success logout",
    };
  });

  fastify.get("/api/auth/me", async function (request, reply) {
    if (!request.session.user) {
      return reply.status(401).send({
        message: "not logged in",
      });
    }
    const token = request.session.accessToken;
    if (!token) {
      return reply.status(401).send({
        message: "access token missing, please login again",
      });
    }

    const response = await getGithubUser(token);

    if (response.error == true) {
      return reply.status(response.errorCodes).send({
        message: response.message,
      });
    }

    return response;
  });
}

module.exports = authRoute;
