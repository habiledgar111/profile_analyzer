require("dotenv").config();

const Fastify = require("fastify");

const app = Fastify({
  logger: true
});

const mainApp = require("./mainApp");

console.log(mainApp);
console.log(typeof mainApp);

app.register(mainApp);

app.listen({ port: 3000 });