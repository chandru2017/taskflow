import express, { type Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { apiRouter } from './routes/index.js';
import { requestLogger } from './middleware/requestLogger.js';
import { apiRateLimiter } from './middleware/rateLimiter.js';

export const createApp = (): Express => {
    const app = express();

    app.disable('x-powered-by');

    app.use(helmet());

    app.use(
        cors({
            origin: env.clientOrigin,
            credentials: true,
        }),
    );

    app.use(express.json());
    app.use(cookieParser());
    app.use(requestLogger);

    app.use('/api', apiRateLimiter, apiRouter);
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
};
