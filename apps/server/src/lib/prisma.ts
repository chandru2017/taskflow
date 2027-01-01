import { PrismaPg } from '@prisma/adapter-pg';
import { env } from '../config/env.js';

const { PrismaClient } = await import(new URL('../../generated/prisma/client.js', import.meta.url).href);

const adapter = new PrismaPg({
    connectionString: env.databaseUrl,
});

export const prisma = new PrismaClient({
    adapter,
});
