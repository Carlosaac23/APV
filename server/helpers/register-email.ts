import nodemailer from 'nodemailer';

import type { VeterinarianEmail } from '../schemas/veterinarian-schema.js';

import { env } from '../config/env.js';
export async function registerEmail(data: VeterinarianEmail) {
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
    subject: 'Confirm your account',
    text: 'Confirm your account',
    html: `<p>Hi ${name}, confirm your account in APV.</p>
      <p>Your account is ready, just have to confirm it in the following link:</p>
      <a href="${env.FRONTEND_URL}/confirm/${token}">Confirm your account</a>
      <p>If you didn't create the account, ignore this message.</p>
      `,
  });

  console.log('Mensaje enviado: %s', info.messageId);
}
