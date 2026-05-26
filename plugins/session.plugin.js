// plugins/session.plugin.js
const fp = require("fastify-plugin");
const cookieModule = require('@fastify/cookie');
const sessionModule = require('@fastify/session');

const cookie = cookieModule.default || cookieModule;
const session = sessionModule.default || sessionModule;

async function sessionPlugin(fastify) {
  // Hanya daftarkan cookie jika decorator 'serializeCookie' belum ada
  if (!fastify.hasDecorator('serializeCookie')) {
    fastify.register(cookie);
  }

  fastify.register(session, {
    secret: process.env.SESSION_SECRET, 
    cookie: {
      secure: false
    },
    saveUninitialized: false
  });
}

module.exports = fp(sessionPlugin);