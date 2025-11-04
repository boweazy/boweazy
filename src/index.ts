import app from './app';
import { config } from './config/config';

const PORT = config.port;

const server = app.listen(PORT, () => {
  console.warn(`Server is running on port ${PORT}`);
  console.warn(`Environment: ${config.nodeEnv}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.warn('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.warn('HTTP server closed');
  });
});

process.on('SIGINT', () => {
  console.warn('SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.warn('HTTP server closed');
  });
});

export default server;
