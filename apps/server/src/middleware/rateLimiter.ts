import { rateLimit } from 'express-rate-limit';

export const apiRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => req.path === '/health',
    message: {
        success: false,
        error: {
            message: 'Too many requests. Please try again later.',
        },
    },
});
