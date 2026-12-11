import type { VeterinarianEmail } from '../schemas/veterinarian-schema.js';

import { env } from '../config/env.js';
import { sendEmail } from './mailer.js';
export async function registerEmail(data: VeterinarianEmail) {
  const { name, email, token } = data;

  await sendEmail({
    to: email,
    subject: 'Confirm your account',
    text: 'Confirm your account',
    html: `<p>Hi ${name}, confirm your account in APV.</p>
      <p>Your account is ready, just have to confirm it in the following link:</p>
      <a href="${env.FRONTEND_URL}/confirm/${token}">Confirm your account</a>
      <p>If you didn't create the account, ignore this message.</p>
      `,
  });
}
