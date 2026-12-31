import { env } from '../config/env.js';

export const getHealthStatus = () => {
    return {
        status: 'ok',
        uptime: Math.floor(process.uptime()),
        environment: env.nodeEnv,
        timestamp: new Date().toISOString(),
    };
};
