import nodemailer from 'nodemailer';
import { Resend } from 'resend';

import { env } from '../config/env.js';

interface EmailMessage {
  to: string;
  subject: string;
  text: string;
  html: string;
}

export class EmailDeliveryError extends Error {
  constructor(
    readonly provider: 'mailtrap' | 'resend',
    readonly category: string,
    readonly statusCode: number | null = null
  ) {
    super('Email delivery failed.');
    this.name = 'EmailDeliveryError';
  }
}

function createSender(config: typeof env): (message: EmailMessage) => Promise<void> {
  if (config.EMAIL_PROVIDER === 'mailtrap') {
    const transport = nodemailer.createTransport({
      host: config.EMAIL_HOST,
      port: config.EMAIL_PORT,
      secure: false,
      requireTLS: true,
      dnsTimeout: 10_000,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 10_000,
      auth: { user: config.EMAIL_USER, pass: config.EMAIL_PASSWORD },
    });

    return async message => {
      try {
        await transport.sendMail({
          ...message,
          from: { name: 'APV', address: config.EMAIL_FROM },
        });
      } catch {
        throw new EmailDeliveryError('mailtrap', 'smtp_error');
      }
    };
  }

  const resend = new Resend(config.RESEND_API_KEY);

  return async message => {
    const signal = AbortSignal.timeout(10_000);
    const { data, error } = await resend.emails.send(
      {
        ...message,
        from: `APV <${config.EMAIL_FROM}>`,
        to: [message.to],
      },
      { signal }
    );

    if (error) {
      throw new EmailDeliveryError(
        'resend',
        signal.aborted ? 'timeout' : error.name,
        error.statusCode
      );
    }

    console.info('Email accepted by Resend', { messageId: data.id });
  };
}

export const sendEmail = createSender(env);
