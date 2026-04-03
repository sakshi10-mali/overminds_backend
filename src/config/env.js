import dotenv from 'dotenv';

dotenv.config();

function asNumber(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export const port = asNumber(process.env.BACKEND_PORT, 5001);
export const contactReceiverEmail =
  process.env.CONTACT_RECEIVER_EMAIL || 'overmindstech@gmail.com';
export const smtp = {
  host: process.env.SMTP_HOST,
  port: asNumber(process.env.SMTP_PORT, 587),
  secure: process.env.SMTP_SECURE === 'true',
  user: process.env.SMTP_USER,
  pass: process.env.SMTP_PASS,
  from: process.env.SMTP_FROM || process.env.SMTP_USER,
  family: process.env.SMTP_FAMILY ? asNumber(process.env.SMTP_FAMILY, undefined) : undefined,
  connectionTimeout: asNumber(process.env.SMTP_CONNECTION_TIMEOUT, 10000),
  greetingTimeout: asNumber(process.env.SMTP_GREETING_TIMEOUT, 10000),
  socketTimeout: asNumber(process.env.SMTP_SOCKET_TIMEOUT, 20000)
};
