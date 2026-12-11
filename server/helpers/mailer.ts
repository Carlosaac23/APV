import nodemailer from 'nodemailer';

import { env } from '../config/env.js';

interface EmailMessage {
  to: string;
  subject: string;
  text: string;
  html: string;
}

function createSender(config: typeof env): (message: EmailMessage) => Promise<void> {
  if (config.EMAIL_PROVIDER === 'mailtrap') {
    const transport = nodemailer.createTransport({
      host: config.EMAIL_HOST,
      port: config.EMAIL_PORT,
      secure: false,
      requireTLS: true,
      auth: { user: config.EMAIL_USER, pass: config.EMAIL_PASSWORD },
    });

    return async message => {
      await transport.sendMail({
        ...message,
        from: { name: 'APV', address: config.EMAIL_FROM },
      });
    };
  }

  return async message => {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...message,
        from: `APV <${config.EMAIL_FROM}>`,
        to: [message.to],
      }),
      signal: AbortSignal.timeout(10_000),
    });

    await res.body?.cancel();

    if (!res.ok) {
      throw new Error(`Resend rejected the email request (HTTP ${res.status}).`);
    }
  };
}

export const sendEmail = createSender(env);
