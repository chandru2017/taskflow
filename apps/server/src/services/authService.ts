import { Prisma } from '../generated/prisma/client.js';
import { prisma } from '../lib/prisma.js';
import { ApiError } from '../utils/ApiError.js';
import { hashPassword } from '../utils/password.js';
import type { RegisterInput } from '../schemas/authSchema.js';
import { createHash } from 'node:crypto';
import type { LoginInput } from '../schemas/authSchema.js';
import { comparePassword } from '../utils/password.js';
import { generateAccessToken, generateRefreshToken } from '../utils/token.js';

export const registerUser = async (input: RegisterInput) => {
    const { name, email, password } = input;

    const passwordHash = await hashPassword(password);

    try {
        const user = await prisma.user.create({
            data: {
                name,
                email,
                passwordHash,
            },
            select: {
                id: true,
                name: true,
                email: true,
                themePreference: true,
                createdAt: true,
            },
        });

        return user;
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
            throw new ApiError(409, 'Email is already registered');
        }

        throw error;
    }
};

export const loginUser = async (input: LoginInput) => {
    const { email, password } = input;

    // Find user by email
    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        throw new ApiError(401, 'Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
        throw new ApiError(401, 'Invalid email or password');
    }

    // Generate tokens
    const accessToken = await generateAccessToken(user.id);
    const refreshToken = await generateRefreshToken(user.id);

    // Hash refresh token before storing
    const tokenHash = createHash('sha256').update(refreshToken).digest('hex');

    // Store refresh token in database
    await prisma.refreshToken.create({
        data: {
            userId: user.id,
            tokenHash,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
    });

    // Return safe user details
    const safeUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        themePreference: user.themePreference,
        createdAt: user.createdAt,
    };

    return {
        user: safeUser,
        accessToken,
        refreshToken,
    };
};
