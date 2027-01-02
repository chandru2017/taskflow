import { createHash, randomBytes } from 'node:crypto';
import { prisma } from '../lib/prisma.js';
import type { ForgotPasswordInput, ResetPasswordInput } from '../schemas/authSchema.js';
import { Prisma } from '../generated/prisma/browser.js';
import { ApiError } from '../utils/ApiError.js';
import { hashPassword } from '../utils/password.js';

const RESET_TOKEN_EXPIRY = 15 * 60 * 1000;

export const requestPasswordReset = async (input: ForgotPasswordInput) => {
    const user = await prisma.user.findUnique({
        where: {
            email: input.email,
        },
        select: {
            id: true,
        },
    });

    // Return the same result even if the email does not exist.
    if (!user) {
        return null;
    }

    // Generate a secure random token.
    const resetToken = randomBytes(32).toString('hex');

    // Store only its SHA-256 hash.
    const tokenHash = createHash('sha256').update(resetToken).digest('hex');

    const expiresAt = new Date(Date.now() + RESET_TOKEN_EXPIRY);

    await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        // Invalidate previous unused reset tokens.
        await tx.passwordResetToken.updateMany({
            where: {
                userId: user.id,
                usedAt: null,
            },
            data: {
                usedAt: new Date(),
            },
        });

        // Store the new reset token.
        await tx.passwordResetToken.create({
            data: {
                userId: user.id,
                tokenHash,
                expiresAt,
            },
        });
    });

    return resetToken;
};

// Note: The reset token should be sent to the user's email in a real application.
export const resetUserPassword = async (input: ResetPasswordInput) => {
    const { token, newPassword } = input;

    // Hash the received reset token
    const tokenHash = createHash('sha256').update(token).digest('hex');

    // Hash the new password
    const passwordHash = await hashPassword(newPassword);

    return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        // Find a valid, unused reset token
        const resetToken = await tx.passwordResetToken.findFirst({
            where: {
                tokenHash,
                usedAt: null,
                expiresAt: {
                    gt: new Date(),
                },
            },
        });

        if (!resetToken) {
            throw new ApiError(400, 'Invalid or expired reset token');
        }

        // Mark reset token as used
        const updatedToken = await tx.passwordResetToken.updateMany({
            where: {
                id: resetToken.id,
                usedAt: null,
                expiresAt: {
                    gt: new Date(),
                },
            },
            data: {
                usedAt: new Date(),
            },
        });

        if (updatedToken.count !== 1) {
            throw new ApiError(400, 'Invalid or expired reset token');
        }

        // Update user password
        await tx.user.update({
            where: {
                id: resetToken.userId,
            },
            data: {
                passwordHash,
            },
        });

        // Revoke all existing refresh tokens
        await tx.refreshToken.updateMany({
            where: {
                userId: resetToken.userId,
                revokedAt: null,
            },
            data: {
                revokedAt: new Date(),
            },
        });

        return {
            message: 'Password reset successful',
        };
    });
};
