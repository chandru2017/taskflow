import type { RequestHandler } from 'express';
import { verifyAccessToken } from '../utils/token.js';
import { ApiError } from '../utils/ApiError.js';

export const authenticate: RequestHandler = async (req, _res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization?.startsWith('Bearer ')) {
            throw new ApiError(401, 'Authentication required');
        }

        const token = authorization.slice(7);

        if (!token) {
            throw new ApiError(401, 'Authentication required');
        }

        req.userId = await verifyAccessToken(token);

        next();
    } catch (error) {
        next(error);
    }
};
