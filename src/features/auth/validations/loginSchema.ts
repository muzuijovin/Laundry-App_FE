import * as z from 'zod';

export const loginSchema = z.object({
  email: z
    .email('Email format must be valid')
    .trim()
    .toLowerCase()
    .max(255, 'Email must be less than 256 characters'),

  password: z
    .string()
    .min(1, 'Password is required')
    .max(100, 'Maximum input is 100 characters'),
});

export type LoginInput = z.input<typeof loginSchema>;
export type LoginOutput = z.output<typeof loginSchema>;
