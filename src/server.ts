import app from './app';
import { config, connectDatabase } from './config';

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDatabase();

    // Start Express server
    app.listen(config.port, () => {
      console.log(`🚀 Server is running on port ${config.port}`);
      console.log(`📍 API endpoint: http://localhost:${config.port}/api/tasks`);
      console.log(`🏠 Home: http://localhost:${config.port}/`);
      console.log(`⏰ Started at: ${new Date().toLocaleString()}\n`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

