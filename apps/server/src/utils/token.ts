import { SignJWT, jwtVerify } from 'jose';
import { env } from '../config/env.js';
import { ApiError } from './ApiError.js';

const accessSecret = new TextEncoder().encode(env.jwtAccessSecret);
const refreshSecret = new TextEncoder().encode(env.jwtRefreshSecret);

export const generateAccessToken = async (userId: string): Promise<string> => {
    return new SignJWT({ type: 'access' })
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(userId)
        .setIssuedAt()
        .setExpirationTime('15m')
        .sign(accessSecret);
};

export const generateRefreshToken = async (userId: string): Promise<string> => {
    return new SignJWT({ type: 'refresh' })
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(userId)
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(refreshSecret);
};

export const verifyAccessToken = async (token: string): Promise<string> => {
    try {
        const { payload } = await jwtVerify(token, accessSecret);

        if (payload.type !== 'access' || !payload.sub) {
            throw new Error('Invalid access token');
        }

        return payload.sub;
    } catch {
        throw new ApiError(401, 'Invalid or expired token');
    }
};

export const verifyRefreshToken = async (token: string): Promise<string> => {
    try {
        const { payload } = await jwtVerify(token, refreshSecret);

        if (payload.type !== 'refresh' || !payload.sub) {
            throw new Error('Invalid refresh token');
        }

        return payload.sub;
    } catch {
        throw new ApiError(401, 'Invalid or expired token');
    }
};
