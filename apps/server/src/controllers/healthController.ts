import type { RequestHandler } from 'express';
import { getHealthStatus } from '../services/healthService.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const getHealth = (): RequestHandler => {
    return async (_req, res, next) => {
        try {
            const health = await getHealthStatus();

            sendSuccess(res, 200, 'Health check successful', health);
        } catch (error) {
            next(error);
        }
    };
};
