import { env } from '../config/env.js';
import { prisma } from '../lib/prisma.js';
import { ApiError } from '../utils/ApiError.js';

export const getHealthStatus = async () => {
    try {
        await prisma.$queryRaw`SELECT 1`;
    } catch {
        throw new ApiError(503, 'Database connection failed');
    }

    return {
        status: 'ok',
        database: 'connected',
        uptime: Math.floor(process.uptime()),
        environment: env.nodeEnv,
        timestamp: new Date().toISOString(),
    };
};
