const nodemailer = require('nodemailer');

function createTransporter(smtp) {
  return nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    pool: true,
    maxConnections: 5,
    maxMessages: 100,
    connectionTimeout: smtp.connectionTimeout,
    greetingTimeout: smtp.greetingTimeout,
    socketTimeout: smtp.socketTimeout,
    family: smtp.family,
    auth: {
      user: smtp.user,
      pass: smtp.pass
    }
  });
}

module.exports = { createTransporter };

