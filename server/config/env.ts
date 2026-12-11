import { z } from 'zod';

const portSchema = z.coerce.number().int().min(1).max(65535);
const requiredString = z.string().refine(value => value.trim().length > 0);
const frontendUrlSchema = z
  .url({ protocol: /^https?$/ })
  .refine(value => URL.canParse(value) && new URL(value).origin === value);

const common = {
  MONGO_URI: requiredString,
  JWT_SECRET: requiredString,
  FRONTEND_URL: frontendUrlSchema,
  PORT: z.preprocess(
    value => (typeof value === 'string' && value.trim() === '' ? undefined : value),
    portSchema.default(4000)
  ),
  EMAIL_FROM: z.email(),
};

const envSchema = z.discriminatedUnion('EMAIL_PROVIDER', [
  z.object({
    ...common,
    EMAIL_PROVIDER: z.literal('mailtrap'),
    EMAIL_HOST: z.literal('sandbox.smtp.mailtrap.io'),
    EMAIL_PORT: z.coerce.number().pipe(z.literal(2525)),
    EMAIL_USER: requiredString,
    EMAIL_PASSWORD: requiredString,
  }),
  z.object({
    ...common,
    EMAIL_PROVIDER: z.literal('resend'),
    FRONTEND_URL: frontendUrlSchema.refine(value => value.startsWith('https://')),
    EMAIL_FROM: z
      .email()
      .refine(value => value.toLowerCase().endsWith('@mail.apv-veterinarian.site')),
    RESEND_API_KEY: requiredString,
  }),
]);

const result = envSchema.safeParse(process.env);

if (!result.success) {
  const invalidVariables = [...new Set(result.error.issues.map(issue => issue.path.join('.')))];
  throw new Error(`Invalid environment variables: ${invalidVariables.join(', ')}`);
}

export const env = result.data;
