const fp = require("fastify-plugin");
const oauthModule = require("@fastify/oauth2");
const oauth = oauthModule.default || oauthModule;

async function oauthPlugin(fastify) {
  fastify.register(oauth, {
    name: "githubOAuth2",
    scope: ["user:email"],
    credentials: {
      client: {
        id: process.env.GITHUB_CLIENT_ID,
        secret: process.env.GITHUB_CLIENT_SECRET
      },
      auth: oauthModule.GITHUB_CONFIGURATION
    },
    startRedirectPath: "/auth/github/login",
    callbackUri: "http://localhost:3000/api/auth/callback",
    cookie: {
      path: '/'
    }
  });
}

// Bungkus ekspor modul dengan fp
module.exports = fp(oauthPlugin);