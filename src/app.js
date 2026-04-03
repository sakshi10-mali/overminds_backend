import express from 'express';
import cors from 'cors';

import { contactRouter } from './routes/contact.js';

export function createApp({ transporter, receiverEmail, fromEmail }) {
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
