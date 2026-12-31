import type { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';

export const registerHealthRoutes = (router: Router) => {
    router.get('/health', getHealth());
};
