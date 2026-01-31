// lib/db/index.ts
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { Collection } from 'mongodb'; // Import the type for the map function

// Types
export interface DatabaseConfig {
  uri: string;
  options: mongoose.ConnectOptions;
}

// Global cache for development (hot reload)
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

// Initialize cache
const cached: MongooseCache = global.mongoose || { conn: null, promise: null };

if (process.env.NODE_ENV === 'development') {
  global.mongoose = cached;
}

// Database configuration
const getDatabaseConfig = (): DatabaseConfig => {
  const isProduction = process.env.NODE_ENV === 'production';
  const isTest = process.env.NODE_ENV === 'test';
  
  // Use in-memory database for testing
  if (isTest) {
    return {
      uri: 'mongodb://localhost:27017/test',
      options: {
        autoIndex: true,
        connectTimeoutMS: 10000,
        socketTimeoutMS: 45000,
      },
    };
  }

  // Default configuration
  const defaultConfig: DatabaseConfig = {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/quickshop',
    options: {
      autoIndex: !isProduction, // Don't build indexes in production
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: isProduction ? 50 : 10,
      minPoolSize: isProduction ? 10 : 1,
      retryWrites: true,
      w: 'majority',
    },
  };

  // Production-specific options
  if (isProduction) {
    defaultConfig.options = {
      ...defaultConfig.options,
      tls: true,
      tlsAllowInvalidCertificates: false,
      replicaSet: process.env.MONGODB_REPLICA_SET,
      readPreference: 'secondaryPreferred',
      retryReads: true,
    };
  }

  return defaultConfig;
};

// In-memory database for development/testing
let mongoMemoryServer: MongoMemoryServer | null = null;

export async function setupMemoryDatabase() {
  if (process.env.USE_MEMORY_DB === 'true' || process.env.NODE_ENV === 'test') {
    try {
      mongoMemoryServer = await MongoMemoryServer.create({
        instance: {
          dbName: 'quickshop_test',
          port: 27017,
        },
        binary: {
          version: '6.0.12',
        },
      });

      const uri = mongoMemoryServer.getUri();
      console.log(`📊 In-memory MongoDB running at: ${uri}`);
      
      return uri;
    } catch (error) {
      console.error('Failed to setup in-memory database:', error);
      throw error;
    }
  }
  return null;
}

// Database connection
export async function connectDatabase(): Promise<typeof mongoose> {
  const config = getDatabaseConfig();

  // Return cached connection if available
  if (cached.conn) {
    console.log('📊 Using cached MongoDB connection');
    return cached.conn;
  }

  // Setup memory database if needed
  if (config.uri.includes('localhost') && !process.env.MONGODB_URI) {
    const memoryUri = await setupMemoryDatabase();
    if (memoryUri) {
      config.uri = memoryUri;
    }
  }

  // Validate URI
  if (!config.uri) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  // Create connection promise if not exists
  if (!cached.promise) {
    console.log(`📊 Connecting to MongoDB at: ${config.uri.replace(/\/\/([^:]+):[^@]+@/, '//$1:****@')}`);
    
    cached.promise = mongoose.connect(config.uri, config.options).then((mongooseInstance) => {
      console.log('✅ MongoDB connected successfully');
      
      // Setup connection event handlers
      mongooseInstance.connection.on('connected', () => {
        console.log('📊 MongoDB connection established');
      });

      mongooseInstance.connection.on('error', (error) => {
        console.error('❌ MongoDB connection error:', error);
      });

      mongooseInstance.connection.on('disconnected', () => {
        console.log('⚠️ MongoDB disconnected');
      });

      // Graceful shutdown
      process.on('SIGINT', async () => {
        await mongooseInstance.connection.close();
        console.log('📊 MongoDB connection closed through app termination');
        process.exit(0);
      });

      return mongooseInstance;
    }).catch((error) => {
      console.error('❌ MongoDB connection failed:', error);
      cached.promise = null; // Reset promise on error
      throw error;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

// Database disconnection
export async function disconnectDatabase(): Promise<void> {
  if (cached.conn) {
    await mongoose.disconnect();
    cached.conn = null;
    cached.promise = null;
    console.log('📊 MongoDB disconnected');
  }

  // Stop in-memory server if running
  if (mongoMemoryServer) {
    await mongoMemoryServer.stop();
    mongoMemoryServer = null;
    console.log('📊 In-memory MongoDB stopped');
  }
}

// Database health check
export async function checkDatabaseHealth(): Promise<{
  status: 'healthy' | 'unhealthy';
  message: string;
  details?: any;
}> {
  try {
    const conn = await connectDatabase();
    
    // 1. Guard against undefined database connection
    const db = conn.connection.db;
    if (!db) {
      return {
        status: 'unhealthy',
        message: 'Database connection established, but DB object is undefined.',
      };
    }

    // 2. Ping the database using the verified 'db' object
    const pingResult = await db.command({ ping: 1 });
    
    // 3. Get database stats
    const stats = await db.stats();


    return {
      status: 'healthy',
      message: 'Database is connected and responsive',
      details: {
        host: conn.connection.host,
        name: conn.connection.name,
        readyState: conn.connection.readyState,
        collections: stats.collections,
        objects: stats.objects,
        dataSize: stats.dataSize,
        storageSize: stats.storageSize,
        indexSize: stats.indexSize,
      },
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      message: 'Database connection failed',
      details: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

// Database utilities
export class DatabaseUtils {
  // Clear all collections (for testing)
  static async clearCollections(collectionsToKeep: string[] = []): Promise<void> {
    const conn = mongoose.connection;
    if (conn.readyState !== 1) {
      throw new Error('Database not connected');
    }

     // 2. Type guard: Verify db exists to satisfy TypeScript
    const db = conn.db;
    if (!db) {
      throw new Error('Database object is undefined despite active connection');
    }

     // 3. Use the verified 'db' object
    const collections = await db.collections();
    
    for (const collection of collections) {
      const collectionName = collection.collectionName;
      
     // Skip system collections and specified collections
      if (collectionName.startsWith('system.') || collectionsToKeep.includes(collectionName)) {
        continue;
      }


      try {
        await collection.deleteMany({});
        console.log(`🗑️ Cleared collection: ${collectionName}`);
      } catch (error) {
        console.error(`❌ Failed to clear collection ${collectionName}:`, error);
      }
    }
  }

  // Create indexes for all models
  static async createIndexes(): Promise<void> {
    const models = mongoose.modelNames();
    
    for (const modelName of models) {
      try {
        const model = mongoose.model(modelName);
        await model.createIndexes();
        console.log(`📈 Created indexes for: ${modelName}`);
      } catch (error) {
        console.error(`❌ Failed to create indexes for ${modelName}:`, error);
      }
    }
  }

  // Backup database (simple export)
  static async exportData(collections: string[] = []): Promise<Record<string, any[]>> {
    const conn = mongoose.connection;
    if (conn.readyState !== 1) {
      throw new Error('Database not connected');
    }

    const exportData: Record<string, any[]> = {};

    const db = conn.db;
    
        // 2. Type Guard: This fixes "Cannot find name 'db'" and "possibly undefined"
    if (!db) {
      throw new Error('Database instance is not initialized. Ensure connect() was called.');
    }
    

    // Explicitly type 'c' as Collection to fix the 'any' error
    const allCollections = collections.length > 0 
      ? collections 
      : (await db.collections()).map((c: Collection) => c.collectionName);

    for (const collectionName of allCollections) {
      if (collectionName.startsWith('system.')) continue;
      
      try {
        const collection = conn.collection(collectionName);
        const data = await collection.find({}).toArray();
        exportData[collectionName] = data;
        console.log(`💾 Exported ${data.length} documents from ${collectionName}`);
      } catch (error) {
        console.error(`❌ Failed to export ${collectionName}:`, error);
      }
    }

    return exportData;
  }

  // Import data
  static async importData(data: Record<string, any[]>): Promise<void> {
    const conn = mongoose.connection;
    if (conn.readyState !== 1) {
      throw new Error('Database not connected');
    }

    for (const [collectionName, documents] of Object.entries(data)) {
      try {
        const collection = conn.collection(collectionName);
        
        // Clear existing data
        await collection.deleteMany({});
        
        // Insert new data
        if (documents.length > 0) {
          await collection.insertMany(documents);
          console.log(`📥 Imported ${documents.length} documents to ${collectionName}`);
        }
      } catch (error) {
        console.error(`❌ Failed to import ${collectionName}:`, error);
      }
    }
  }
}

// Transaction support
export async function withTransaction<T>(
  operation: (session: mongoose.ClientSession) => Promise<T>
): Promise<T> {
  const session = await mongoose.startSession();
  
  try {
    let result: T;
    
    await session.withTransaction(async () => {
      result = await operation(session);
    });

    return result!;
  } finally {
    await session.endSession();
  }
}

// Connection state monitoring
export class DatabaseMonitor {
  private static instance: DatabaseMonitor;
  private connectionAttempts = 0;
  private maxConnectionAttempts = 5;
  private reconnectDelay = 5000; // 5 seconds
  private reconnectTimer: NodeJS.Timeout | null = null;

  private constructor() {
    this.setupEventListeners();
  }

  static getInstance(): DatabaseMonitor {
    if (!DatabaseMonitor.instance) {
      DatabaseMonitor.instance = new DatabaseMonitor();
    }
    return DatabaseMonitor.instance;
  }

  private setupEventListeners(): void {
    const connection = mongoose.connection;

    connection.on('connected', () => {
      console.log('✅ MongoDB connection established');
      this.connectionAttempts = 0; // Reset attempts on successful connection
      this.clearReconnectTimer();
    });

    connection.on('disconnected', () => {
      console.log('⚠️ MongoDB disconnected');
      this.attemptReconnection();
    });

    connection.on('reconnected', () => {
      console.log('🔄 MongoDB reconnected');
      this.connectionAttempts = 0;
      this.clearReconnectTimer();
    });

    connection.on('error', (error) => {
      console.error('❌ MongoDB connection error:', error.message);
    });
  }

  private async attemptReconnection(): Promise<void> {
    if (this.connectionAttempts >= this.maxConnectionAttempts) {
      console.error(`❌ Max reconnection attempts (${this.maxConnectionAttempts}) reached`);
      return;
    }

    this.connectionAttempts++;
    console.log(`🔄 Reconnection attempt ${this.connectionAttempts}/${this.maxConnectionAttempts}`);

    this.clearReconnectTimer();

    this.reconnectTimer = setTimeout(async () => {
      try {
        await connectDatabase();
      } catch (error) {
        console.error('❌ Reconnection failed:', error);
        this.attemptReconnection();
      }
    }, this.reconnectDelay);
  }

  private clearReconnectTimer(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  getConnectionStatus(): {
    status: 'connected' | 'disconnected' | 'connecting' | 'disconnecting';
    attempts: number;
    maxAttempts: number;
  } {
    const connection = mongoose.connection;
    return {
      status: connection.readyState === 1 ? 'connected' : 
              connection.readyState === 2 ? 'connecting' :
              connection.readyState === 3 ? 'disconnecting' : 'disconnected',
      attempts: this.connectionAttempts,
      maxAttempts: this.maxConnectionAttempts,
    };
  }
}

// Initialize monitor singleton
export const dbMonitor = DatabaseMonitor.getInstance();

// Export mongoose for direct access if needed
export { mongoose };