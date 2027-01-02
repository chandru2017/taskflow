import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
    PORT: z.coerce.number().int().min(1).max(65535).default(3001),

    CLIENT_ORIGIN: z.url().default('http://localhost:5173'),

    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),

    DATABASE_URL: z.url(),

    JWT_ACCESS_SECRET: z.string().min(32),
    JWT_REFRESH_SECRET: z.string().min(32),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
    const errors = result.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('\n');

    throw new Error(`Invalid environment configuration:\n${errors}`);
}

export const env = {
    port: result.data.PORT,
    clientOrigin: result.data.CLIENT_ORIGIN,
    nodeEnv: result.data.NODE_ENV,
    databaseUrl: result.data.DATABASE_URL,
    jwtAccessSecret: result.data.JWT_ACCESS_SECRET,
    jwtRefreshSecret: result.data.JWT_REFRESH_SECRET,
};
