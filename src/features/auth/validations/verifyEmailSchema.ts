import * as z from 'zod';

export const verifyEmailSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Password minimum is 8 characters')
      .max(100, 'Password must be below 100 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type VerifyEmailInput = z.input<typeof verifyEmailSchema>;
export type VerifyEmailOutput = z.output<typeof verifyEmailSchema>;