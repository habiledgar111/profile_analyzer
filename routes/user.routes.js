const { getAuthenticatedRepos, getAllMyLanguage } = require("../service/repos.service.js");

async function userRoutes(fastify) {
  fastify.get("/user/repos", async (request, reply) => {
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

    const response = await getAuthenticatedRepos(token);

    if (response.error == true) {
      return reply.status(response.errorCodes).send({
        message: response.message,
      });
    }

    return response;
  });

  fastify.get("/user/languages", async (request, reply) => {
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

    const response = await getAllMyLanguage(token);

    if (response.error == true) {
      return reply.status(response.errorCodes || 500).send({
        message: response.message,
      });
    }

    return response;
  });
}

module.exports = userRoutes;
