import express, { type Express } from 'express';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { registerHealthRoutes } from './routes/health.js';

export const createApp = (): Express => {
    const app = express();
    const apiRouter = express.Router();

    app.disable('x-powered-by');
    app.use(express.json());
    app.use((req, res, next) => {
        const origin = req.headers.origin;

        if (origin === env.clientOrigin) {
            res.setHeader('Access-Control-Allow-Origin', env.clientOrigin);
            res.setHeader('Vary', 'Origin');
        }

        next();
    });

    registerHealthRoutes(apiRouter);
    app.use('/api', apiRouter);
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
};
