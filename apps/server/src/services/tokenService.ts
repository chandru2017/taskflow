import { createHash } from 'node:crypto';
import { prisma } from '../lib/prisma.js';
import { ApiError } from '../utils/ApiError.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/token.js';
import { Prisma } from '../generated/prisma/browser.js';

const REFRESH_TOKEN_EXPIRY = 7 * 24 * 60 * 60 * 1000;

export const refreshUserTokens = async (refreshToken: string) => {
    // Verify refresh JWT and extract user ID
    const userId = await verifyRefreshToken(refreshToken);

    // Hash the received refresh token
    const tokenHash = createHash('sha256').update(refreshToken).digest('hex');

    return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        // Find valid refresh token in database
        const storedToken = await tx.refreshToken.findFirst({
            where: {
                tokenHash,
                userId,
                revokedAt: null,
                expiresAt: {
                    gt: new Date(),
                },
            },
        });

        if (!storedToken) {
            throw new ApiError(401, 'Invalid or expired refresh token');
        }

        // Revoke the old refresh token
        const revokedToken = await tx.refreshToken.updateMany({
            where: {
                id: storedToken.id,
                revokedAt: null,
                expiresAt: {
                    gt: new Date(),
                },
            },
            data: {
                revokedAt: new Date(),
            },
        });

        if (revokedToken.count !== 1) {
            throw new ApiError(401, 'Invalid or expired refresh token');
        }

        // Generate new tokens
        const newAccessToken = await generateAccessToken(userId);
        const newRefreshToken = await generateRefreshToken(userId);

        // Hash the new refresh token
        const newTokenHash = createHash('sha256').update(newRefreshToken).digest('hex');

        // Store the new refresh token
        await tx.refreshToken.create({
            data: {
                userId,
                tokenHash: newTokenHash,
                expiresAt: new Date(Date.now() + REFRESH_TOKEN_EXPIRY),
            },
        });

        return {
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        };
    });
};

export const revokeRefreshToken = async (refreshToken: string) => {
    const tokenHash = createHash('sha256').update(refreshToken).digest('hex');

    await prisma.refreshToken.updateMany({
        where: {
            tokenHash,
            revokedAt: null,
        },
        data: {
            revokedAt: new Date(),
        },
    });
};
