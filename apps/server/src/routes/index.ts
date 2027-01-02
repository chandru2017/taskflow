import { Router, type Router as ExpressRouter } from 'express';
import { registerHealthRoutes } from './health.js';
import { registerAuthRoutes } from './auth.js';

export const apiRouter: ExpressRouter = Router();

registerHealthRoutes(apiRouter);
registerAuthRoutes(apiRouter);
