import dotenv from 'dotenv';

dotenv.config();

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true,
  },
  api: {
    prefix: '/api',
    version: 'v1',
  },
  // Add more configuration as needed
  // database: {
  //   host: process.env.DB_HOST || 'localhost',
  //   port: parseInt(process.env.DB_PORT || '5432', 10),
  //   name: process.env.DB_NAME || 'smartflowsystems',
  //   user: process.env.DB_USER || 'postgres',
  //   password: process.env.DB_PASSWORD || '',
  // },
} as const;
