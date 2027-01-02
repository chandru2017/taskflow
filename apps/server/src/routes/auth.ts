import type { Router } from 'express';
import { forgotPassword, getMe, logout, refresh, register, resetPassword } from '../controllers/authController.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { forgotPasswordSchema, registerSchema, resetPasswordSchema } from '../schemas/authSchema.js';
import { login } from '../controllers/authController.js';
import { loginSchema } from '../schemas/authSchema.js';
import { authenticate } from '../middleware/authenticate.js';

export const registerAuthRoutes = (router: Router) => {
    router.post('/auth/register', validateRequest(registerSchema), register);
    router.post('/auth/login', validateRequest(loginSchema), login);
    router.get('/auth/me', authenticate, getMe);
    router.post('/auth/refresh', refresh);
    router.post('/auth/logout', logout);
    router.post('/auth/forgot-password', validateRequest(forgotPasswordSchema), forgotPassword);
    router.post('/auth/reset-password', validateRequest(resetPasswordSchema), resetPassword);
};
