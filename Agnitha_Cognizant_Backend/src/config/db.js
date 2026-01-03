



const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });   

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
   
    return conn;
  } catch (error) {
    console.error('✗ MongoDB Connection Failed:', error.message);
 
    throw error;
  }
};

module.exports = connectDB;