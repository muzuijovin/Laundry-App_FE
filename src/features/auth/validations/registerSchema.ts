import * as z from 'zod';

export const registerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, 'Full name is required')
    .max(100, 'Full name must be less than 100 characters'),
  email: z
    .email('Email format must be valid')
    .trim()
    .toLowerCase()
    .max(255, 'Email must be less than 256 characters'),
});

export const resendVerificationSchema = registerSchema.pick({ email: true });

export type RegisterInput = z.input<typeof registerSchema>;
export type RegisterOutput = z.output<typeof registerSchema>;
export type ResendVerificationInput = z.input<typeof resendVerificationSchema>;
export type ResendVerificationOutput = z.output<typeof resendVerificationSchema>;