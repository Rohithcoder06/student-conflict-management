const mongoose = require('mongoose')
const connectDB = async() => {
    try{
        await mongoose.connect(process.env.MONGODB_URL)

        console.log('The mongodb is connected succesfully')
    }
    catch(error){
        console.log('The mongodb is not connected succesfully')
        process.exit(1);
    }
};

module.exports = connectDB;