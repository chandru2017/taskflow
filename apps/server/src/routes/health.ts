import type { Router } from 'express';

export const registerHealthRoutes = (router: Router) => {
    router.get('/health', (_req, res) => {
        res.json({
            status: 'ok',
        });
    });
};
