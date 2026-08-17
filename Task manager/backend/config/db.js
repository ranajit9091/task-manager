const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer = null;

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;

    // If no valid MongoDB URI is configured, use in-memory MongoDB
    if (!uri || uri.includes('your_username') || uri.includes('xxxxx')) {
      console.log('⚡ No MongoDB URI configured — starting in-memory database...');
      mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
      console.log('✅ In-Memory MongoDB started successfully');
    }

    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  if (mongoServer) await mongoServer.stop();
  console.log('🛑 MongoDB connection closed');
  process.exit(0);
});

module.exports = connectDB;
