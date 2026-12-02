import { z } from 'zod';

const portSchema = z.coerce.number().int().min(1).max(65535);
const requiredString = z.string().refine(value => value.trim().length > 0);
const emptyPortToUndefined = (value: unknown) =>
  typeof value === 'string' && value.trim() === '' ? undefined : value;

const envSchema = z.object({
  MONGO_URI: requiredString,
  JWT_SECRET: requiredString,
  FRONTEND_URL: z.url({ protocol: /^https?$/ }),
  PORT: z.preprocess(emptyPortToUndefined, portSchema.default(4000)),
  EMAIL_HOST: z.string().optional(),
  EMAIL_PORT: z.preprocess(emptyPortToUndefined, portSchema.optional()),
  EMAIL_USER: z.string().optional(),
  EMAIL_PASSWORD: z.string().optional(),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  const invalidVariables = [...new Set(result.error.issues.map(issue => issue.path[0]))];
  throw new Error(`Invalid environment variables: ${invalidVariables.join(', ')}`);
}

export const env = result.data;
