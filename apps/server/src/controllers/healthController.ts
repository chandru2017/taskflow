import type { RequestHandler } from 'express';
import { getHealthStatus } from '../services/healthService.js';
import { sendSuccess } from '../utils/apiResponse.js';

export const getHealth = (): RequestHandler => {
    return (_req, res) => {
        const health = getHealthStatus();

        sendSuccess(res, 200, 'Health check successful', health);
    };
};
