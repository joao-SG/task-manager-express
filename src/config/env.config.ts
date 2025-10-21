import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

interface EnvironmentConfig {
  // Server Configuration
  port: number;
  nodeEnv: 'development' | 'production' | 'test';
  
  // Database Configuration
  mongodb: {
    uri: string;
    dbName: string;
  };
  
  // CORS Configuration
  cors: {
    origin: string;
  };
}

class ConfigValidator {
  private static validateRequired(value: string | undefined, name: string): string {
    if (!value) {
      throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
  }

  private static validatePort(value: string | undefined): number {
    const port = parseInt(value || '3000', 10);
    if (isNaN(port) || port < 0 || port > 65535) {
      throw new Error(`Invalid PORT: ${value}. Must be a number between 0 and 65535`);
    }
    return port;
  }

  private static validateNodeEnv(value: string | undefined): 'development' | 'production' | 'test' {
    const env = value || 'development';
    if (!['development', 'production', 'test'].includes(env)) {
      throw new Error(`Invalid NODE_ENV: ${env}. Must be development, production, or test`);
    }
    return env as 'development' | 'production' | 'test';
  }

  private static validateMongoDBUri(value: string | undefined): string {
    const uri = this.validateRequired(value, 'MONGODB_URI');
    
    // Basic validation for MongoDB URI format
    if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
      throw new Error('Invalid MONGODB_URI: Must start with mongodb:// or mongodb+srv://');
    }
    
    return uri;
  }

  static validate(): EnvironmentConfig {
    try {
      const config: EnvironmentConfig = {
        port: this.validatePort(process.env.PORT),
        nodeEnv: this.validateNodeEnv(process.env.NODE_ENV),
        mongodb: {
          uri: this.validateMongoDBUri(process.env.MONGODB_URI),
          dbName: process.env.MONGODB_DB_NAME || 'task-manager'
        },
        cors: {
          origin: process.env.CORS_ORIGIN || '*'
        }
      };

      return config;
    } catch (error) {
      if (error instanceof Error) {
        console.error('❌ Configuration Error:', error.message);
        console.error('💡 Please check your .env file and ensure all required variables are set');
      }
      process.exit(1);
    }
  }
}

// Validate and export configuration
export const config = ConfigValidator.validate();

// Log configuration (hide sensitive data)
if (config.nodeEnv === 'development') {
  console.log('\n📋 Configuration loaded:');
  console.log(`   Environment: ${config.nodeEnv}`);
  console.log(`   Port: ${config.port}`);
  console.log(`   Database: ${config.mongodb.uri.split('@')[1] || 'local'}`);
  console.log(`   CORS Origin: ${config.cors.origin}\n`);
}

