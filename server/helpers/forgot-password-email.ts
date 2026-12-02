import nodemailer from 'nodemailer';

import type { VeterinarianEmail } from '../schemas/veterinarian-schema.js';

import { env } from '../config/env.js';
export async function forgotPasswordEmail(data: VeterinarianEmail) {
  const transporter = nodemailer.createTransport({
    ...(env.EMAIL_HOST !== undefined ? { host: env.EMAIL_HOST } : {}),
    ...(env.EMAIL_PORT !== undefined ? { port: env.EMAIL_PORT } : {}),
    auth: {
      ...(env.EMAIL_USER !== undefined ? { user: env.EMAIL_USER } : {}),
      ...(env.EMAIL_PASSWORD !== undefined ? { pass: env.EMAIL_PASSWORD } : {}),
    },
  });

  const { name, email, token } = data;

  const info = await transporter.sendMail({
    from: 'APV',
    to: email,
    subject: 'Reset your password',
    text: 'Reset your password',
    html: `<p>Hi ${name}, you've requested reset your password.</p>
      <p>Follow next link to reset your password:</p>
      <a href="${env.FRONTEND_URL}/forgot-password/${token}">Reset your password</a>
      <p>If you didn't create the account, ignore this message.</p>
      `,
  });

  console.log('Mensaje enviado: %s', info.messageId);
}
