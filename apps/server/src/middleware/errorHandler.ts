import type { ErrorRequestHandler } from 'express';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
    const isApiError = error instanceof ApiError;

    const statusCode = isApiError ? error.statusCode : 500;

    const message = isApiError ? error.message : 'Internal server error';

    if (!isApiError) {
        console.error(error);
    }

    res.status(statusCode).json({
        success: false,
        error: {
            message,
            ...(env.nodeEnv === 'development' && error instanceof Error ? { stack: error.stack } : {}),
        },
    });
};
