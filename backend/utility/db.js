const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async ()=>{
    try {
        
        await mongoose.connect(process.env.MONGODB_URI, {
            // Recommended options (as of Mongoose 7+)
            autoIndex: true,        // Auto-create indexes
            maxPoolSize: 10,        // Maintain up to 10 socket connections
            serverSelectionTimeoutMS: 5000, // Timeout after 5s
            socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
          });
        console.log('db connected successfully');
        
    } catch (error) {
        console.error('Error occured while connecting to db ',error.message);
        process.exit(1);        
    }

};

const db = mongoose.connection;

db.on('connected', () => {
    console.log('MongoDB connected');
});

db.on('error', (err) => {
    console.error('MongoDB connection error:', err);
});

db.on('disconnected', () => {
    console.log('MongoDB disconnected');
});

module.exports = connectDB;
