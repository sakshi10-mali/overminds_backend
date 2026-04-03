import { createApp } from './app.js';
import { contactReceiverEmail, port, smtp } from './config/env.js';
import { createTransporter } from './services/mailer.js';

const transporter = createTransporter(smtp);
const app = createApp({
  transporter,
  receiverEmail: contactReceiverEmail,
  fromEmail: smtp.from
});

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
