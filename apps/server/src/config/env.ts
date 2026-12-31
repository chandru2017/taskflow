import 'dotenv/config';

type Environment = {
    port: number;
    clientOrigin: string;
};

const parsePort = (value: string | undefined) => {
    const port = Number(value ?? 3001);

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error('PORT must be an integer between 1 and 65535');
    }

    return port;
};

export const env: Environment = {
    port: parsePort(process.env.PORT),
    clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
};
