const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI is not configured. Copy .env.example to .env and set the database URI.');
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
    dbName: process.env.MONGO_DB_NAME || 'collaborative_todo'
  });
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

module.exports = connectDB;
