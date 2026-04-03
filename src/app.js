const express = require('express');
const cors = require('cors');

const { contactRouter } = require('./routes/contact');

function createApp({ transporter, receiverEmail, fromEmail }) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/health', (req, res) => res.json({ ok: true }));

  app.use(
    '/api/contact',
    contactRouter({
      transporter,
      receiverEmail,
      fromEmail
    })
  );

  return app;
}

module.exports = { createApp };

