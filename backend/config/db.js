const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGODB_URL || process.env.MONGODB_URI;

        if (!mongoUri) {
            throw new Error('MONGODB_URL or MONGODB_URI is not configured');
        }

        await mongoose.connect(mongoUri);
        console.log('The mongodb is connected successfully');
    } catch (error) {
        console.error(`MongoDB connection failed: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;