const { Pool } = require('pg');
const { MongoClient } = require('mongodb');

// PostgreSQL connection pool (for query execution)
const pgPool = new Pool({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: process.env.POSTGRES_PORT || 5432,
  user: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  database: process.env.POSTGRES_DB || 'ciphersqlstudio',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// MongoDB connection (for persistence)
let mongoClient = null;
let mongoDb = null;

const connectMongoDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ciphersqlstudio';
    mongoClient = new MongoClient(uri);
    await mongoClient.connect();
    mongoDb = mongoClient.db();
    console.log('Connected to MongoDB');
    return mongoDb;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};

const getMongoDB = () => {
  if (!mongoDb) {
    throw new Error('MongoDB not connected. Call connectMongoDB() first.');
  }
  return mongoDb;
};

// Initialize connections
const initializeDatabases = async () => {
  try {
    // Test PostgreSQL connection
    const pgClient = await pgPool.connect();
    console.log('Connected to PostgreSQL');
    pgClient.release();
    
    // Connect to MongoDB
    await connectMongoDB();
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
};

module.exports = {
  pgPool,
  getMongoDB,
  initializeDatabases,
};

