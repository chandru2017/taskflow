import type { RequestHandler } from 'express';
import { registerUser } from '../services/authService.js';
import { sendSuccess } from '../utils/apiResponse.js';
import type { ForgotPasswordInput, RegisterInput, ResetPasswordInput } from '../schemas/authSchema.js';
import { loginUser } from '../services/authService.js';
import type { LoginInput } from '../schemas/authSchema.js';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { refreshUserTokens, revokeRefreshToken } from '../services/tokenService.js';
import { requestPasswordReset, resetUserPassword } from '../services/passwordResetService.js';

export const register: RequestHandler = async (req, res, next) => {
    try {
        const user = await registerUser(req.body as RegisterInput);

        sendSuccess(res, 201, 'Registration successful', user);
    } catch (error) {
        next(error);
    }
};

export const login: RequestHandler = async (req, res, next) => {
    try {
        const result = await loginUser(req.body as LoginInput);

        const { refreshToken, ...responseData } = result;

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: env.nodeEnv === 'production',
            sameSite: 'lax',
            path: '/api/auth',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        sendSuccess(res, 200, 'Login successful', responseData);
    } catch (error) {
        next(error);
    }
};

export const getMe: RequestHandler = (req, res, next) => {
    try {
        if (!req.userId) {
            throw new ApiError(401, 'Authentication required');
        }

        sendSuccess(res, 200, 'Authenticated user', {
            userId: req.userId,
        });
    } catch (error) {
        next(error);
    }
};

export const refresh: RequestHandler = async (req, res, next) => {
    try {
        const refreshToken = req.cookies?.refreshToken;

        if (!refreshToken || typeof refreshToken !== 'string') {
            throw new ApiError(401, 'Refresh token required');
        }

        const result = await refreshUserTokens(refreshToken);

        res.cookie('refreshToken', result.refreshToken, {
            httpOnly: true,
            secure: env.nodeEnv === 'production',
            sameSite: 'lax',
            path: '/api/auth',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        sendSuccess(res, 200, 'Token refreshed successfully', {
            accessToken: result.accessToken,
        });
    } catch (error) {
        next(error);
    }
};

export const logout: RequestHandler = async (req, res, next) => {
    try {
        const refreshToken = req.cookies?.refreshToken;

        if (typeof refreshToken === 'string') {
            await revokeRefreshToken(refreshToken);
        }

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: env.nodeEnv === 'production',
            sameSite: 'lax',
            path: '/api/auth',
        });

        sendSuccess(res, 200, 'Logout successful', null);
    } catch (error) {
        next(error);
    }
};

export const forgotPassword: RequestHandler = async (req, res, next) => {
    try {
        const resetToken = await requestPasswordReset(req.body as ForgotPasswordInput);

        if (resetToken && env.nodeEnv === 'development') {
            console.info(`Password reset token: ${resetToken}`);
        }

        sendSuccess(res, 200, 'If the email is registered, a password reset link will be sent', null);
    } catch (error) {
        next(error);
    }
};

export const resetPassword: RequestHandler = async (req, res, next) => {
    try {
        await resetUserPassword(req.body as ResetPasswordInput);

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: env.nodeEnv === 'production',
            sameSite: 'lax',
            path: '/api/auth',
        });

        sendSuccess(res, 200, 'Password reset successful. Please login again.', null);
    } catch (error) {
        next(error);
    }
};
