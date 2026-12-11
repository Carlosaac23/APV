import type { VeterinarianEmail } from '../schemas/veterinarian-schema.js';

import { env } from '../config/env.js';
import { createAccountEmail } from './account-email-template.js';
import { sendEmail } from './mailer.js';

export async function registerEmail(data: VeterinarianEmail) {
  const { name, email, token } = data;

  await sendEmail({
    to: email,
    ...createAccountEmail({
      name,
      action: 'Confirm your account',
      actionUrl: new URL(`/confirm/${encodeURIComponent(token)}`, env.FRONTEND_URL).href,
      description: 'Confirm your email address to start managing your veterinary patients in APV.',
      notice: "If you didn't create an APV account, you can ignore this email.",
    }),
  });
}
