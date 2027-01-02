import bcrypt from 'bcryptjs';
import { ApiError } from './ApiError.js';

const SALT_ROUNDS = 12;

export const hashPassword = async (password: string): Promise<string> => {
    if (Buffer.byteLength(password, 'utf8') > 72) {
        throw new ApiError(400, 'Password cannot exceed 72 bytes');
    }

    return bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (password: string, passwordHash: string): Promise<boolean> => {
    return bcrypt.compare(password, passwordHash);
};
