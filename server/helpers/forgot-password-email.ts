import type { VeterinarianEmail } from '../schemas/veterinarian-schema.js';

import { env } from '../config/env.js';
import { createAccountEmail } from './account-email-template.js';
import { sendEmail } from './mailer.js';

export async function forgotPasswordEmail(data: VeterinarianEmail) {
  const { name, email, token } = data;

  await sendEmail({
    to: email,
    ...createAccountEmail({
      name,
      action: 'Reset your password',
      actionUrl: new URL(`/forgot-password/${encodeURIComponent(token)}`, env.FRONTEND_URL).href,
      description: 'Use the button below to choose a new password for your APV account.',
      notice:
        "If you didn't request a password reset, you can ignore this email. Your password will stay the same.",
    }),
  });
}
