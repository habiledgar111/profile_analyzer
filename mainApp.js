const path = require("path");

const autoload = require("@fastify/autoload").default;

async function mainApp(fastify, opts) {
  //plugin
  fastify.register(autoload, {
    dir: path.join(__dirname, "plugins"),
  });

  // routes
  fastify.register(autoload, {
    dir: path.join(__dirname, "routes"),
    matchFilter: (path) => path.endsWith(".routes.js"),
    options: opts,
  });
}

module.exports = mainApp;
