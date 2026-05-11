import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/intellmeet');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`⚠️  MongoDB not available: ${error.message}`);
    console.warn('   Server will continue running in limited mode (no database features).');
    // Do NOT exit — allow server to keep running for Socket.io & health checks
  }
};

export default connectDB;
