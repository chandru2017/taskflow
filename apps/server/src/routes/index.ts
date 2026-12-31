import { Router, type Router as ExpressRouter } from 'express';
import { registerHealthRoutes } from './health.js';

export const apiRouter: ExpressRouter = Router();

registerHealthRoutes(apiRouter);
