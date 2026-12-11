import type { VeterinarianEmail } from '../schemas/veterinarian-schema.js';

import { env } from '../config/env.js';
import { sendEmail } from './mailer.js';
export async function forgotPasswordEmail(data: VeterinarianEmail) {
  const { name, email, token } = data;

  await sendEmail({
    to: email,
    subject: 'Reset your password',
    text: 'Reset your password',
    html: `<p>Hi ${name}, you've requested reset your password.</p>
      <p>Follow next link to reset your password:</p>
      <a href="${env.FRONTEND_URL}/forgot-password/${token}">Reset your password</a>
      <p>If you didn't create the account, ignore this message.</p>
      `,
  });
}
