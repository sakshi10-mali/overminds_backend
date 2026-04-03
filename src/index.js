const { createApp } = require('./app');
const env = require('./config/env');
const { createTransporter } = require('./services/mailer');

const transporter = createTransporter(env.smtp);
const app = createApp({
  transporter,
  receiverEmail: env.contactReceiverEmail,
  fromEmail: env.smtp.from
});

app.listen(env.port, () => {
  console.log(`Backend running on port ${env.port}`);
});

