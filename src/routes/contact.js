import express from 'express';

function validateContactBody(body) {
  const { name, email, phone, subject, message } = body || {};
  if (!name || !email || !phone || !subject || !message) {
    return { ok: false, error: 'All fields are required.' };
  }
  return { ok: true, value: { name, email, phone, subject, message } };
}

export function contactRouter({ transporter, receiverEmail, fromEmail }) {
  const router = express.Router();

  router.post('/', (req, res) => {
    const validation = validateContactBody(req.body);
    if (!validation.ok) return res.status(400).json({ error: validation.error });

    const { name, email, phone, subject, message } = validation.value;

    // Send success response immediately to keep response time < 1s
    res.status(200).json({ success: true });

    // Process emails in the background
    Promise.all([
      transporter.sendMail({
        from: `"Overminds Contact" <${fromEmail}>`,
        to: receiverEmail,
        replyTo: email,
        subject: `New Contact Form Submission: ${subject}`,
        text: `You received a new contact form submission.

Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}

Message:
${message}
`
      }),
      transporter.sendMail({
        from: `"Overminds" <${fromEmail}>`,
        to: email,
        subject: 'Thank you for contacting Overminds',
        text: `Hi ${name},

Thank you for contacting Overminds. We have received your message and our team will get back to you soon.

Your submitted details:
- Name: ${name}
- Email: ${email}
- Phone: ${phone}
- Subject: ${subject}
- Message: ${message}

Best regards,
Overminds Team`
      })
    ]).catch((error) => {
      console.error('Background email sending failed:', error);
    });
  });

  return router;
}
