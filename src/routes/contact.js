const express = require('express');

function validateContactBody(body) {
  const { name, email, phone, subject, message } = body || {};
  if (!name || !email || !phone || !subject || !message) {
    return { ok: false, error: 'All fields are required.' };
  }
  return { ok: true, value: { name, email, phone, subject, message } };
}

function contactRouter({ transporter, receiverEmail, fromEmail }) {
  const router = express.Router();

  router.post('/', async (req, res) => {
    const validation = validateContactBody(req.body);
    if (!validation.ok) return res.status(400).json({ error: validation.error });

    const { name, email, phone, subject, message } = validation.value;

    try {
      const adminEmailPromise = transporter.sendMail({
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
      });

      const userEmailPromise = transporter.sendMail({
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
      });

      await Promise.all([adminEmailPromise, userEmailPromise]);
      return res.status(200).json({ success: true });
    } catch (error) {
      return res.status(500).json({ error: 'Unable to send email right now.' });
    }
  });

  return router;
}

module.exports = { contactRouter };

