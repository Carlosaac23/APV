import { z } from 'zod';

const name = z.string().trim().min(1, 'Enter a name.');
const email = z.email({ pattern: z.regexes.html5Email, error: 'Enter a valid email address.' });
const currentPassword = z.string().min(1, 'Enter your password.');
const newPassword = z.string().min(6, 'Use at least 6 characters.');
const confirmation = z.string().min(1, 'Confirm your password.');

export const loginSchema = z.object({ email, password: currentPassword });
export const recoverSchema = z.object({ email });
export const registerSchema = z
  .object({ name, email, password: newPassword, confirmPassword: confirmation })
  .refine(value => value.password === value.confirmPassword, {
    message: 'Passwords must match.',
    path: ['confirmPassword'],
  });
export const resetSchema = z
  .object({ password: newPassword, confirmPassword: confirmation })
  .refine(value => value.password === value.confirmPassword, {
    message: 'Passwords must match.',
    path: ['confirmPassword'],
  });
export const passwordSchema = z
  .object({
    current_password: currentPassword,
    new_password: newPassword,
    confirmPassword: confirmation,
  })
  .refine(value => value.new_password === value.confirmPassword, {
    message: 'Passwords must match.',
    path: ['confirmPassword'],
  });
export const profileSchema = z.object({
  name,
  email,
  phone: z
    .string()
    .refine(
      value => value === '' || (/^[+\d().\s-]+$/.test(value) && /\d/.test(value)),
      'Enter a valid phone number.'
    ),
  web: z.union([z.literal(''), z.url('Enter a full URL, such as https://yourclinic.com.')]),
});
export const patientSchema = z.object({
  name,
  owner: name,
  email,
  discharged: z.iso.date('Choose a valid discharge date.'),
  symptoms: z.string().trim().min(1, 'Describe the symptoms.'),
});
