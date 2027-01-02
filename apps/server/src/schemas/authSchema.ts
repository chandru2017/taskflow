import { z } from 'zod';

// Register schema for validating registration requests
export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'Name must contain at least 2 characters')
        .max(50, 'Name cannot exceed 50 characters'),

    email: z.email('Please provide a valid email address').trim().toLowerCase(),

    password: z
        .string()
        .min(8, 'Password must contain at least 8 characters')
        .max(72, 'Password cannot exceed 72 characters'),
});

export type RegisterInput = z.infer<typeof registerSchema>;

// Login schema for validating login requests
export const loginSchema = z.object({
    email: z.email('Please provide a valid email address').trim().toLowerCase(),

    password: z.string().min(1, 'Password is required').max(72, 'Password cannot exceed 72 characters'),
});

export type LoginInput = z.infer<typeof loginSchema>;

// Forgot password schema for validating forgot password requests
export const forgotPasswordSchema = z.object({
    email: z.email('Please provide a valid email address').trim().toLowerCase(),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

// Reset password schema for validating reset password requests
export const resetPasswordSchema = z.object({
    token: z.string().length(64, 'Invalid reset token'),

    newPassword: z
        .string()
        .min(8, 'Password must contain at least 8 characters')
        .max(72, 'Password cannot exceed 72 characters'),
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
