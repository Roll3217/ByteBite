// MongoDB Configuration
// Handles MongoDB connection setup for the backend

const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { seedDatabase } = require('./seed');

let memoryServer;

const connectDB = async () => {
  try {
    const configuredUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bytebite_db';

    try {
      await mongoose.connect(configuredUri, {
        serverSelectionTimeoutMS: 3000
      });
      console.log('MongoDB connected successfully!');
    } catch (primaryError) {
      // Fall back to an in-memory MongoDB instance for local development.
      memoryServer = await MongoMemoryServer.create({
        instance: { dbName: 'bytebite_db' }
      });

      await mongoose.connect(memoryServer.getUri(), {
        dbName: 'bytebite_db',
        serverSelectionTimeoutMS: 3000
      });

      console.log('MongoDB in-memory server started successfully!');
      console.log(`Primary MongoDB connection failed: ${primaryError.message}`);
    }

    await seedDatabase();
    return mongoose.connection;
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    throw error;
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
};

module.exports = {
  connectDB,
  disconnectDB,
  connection: mongoose.connection,
  mongoose
};
