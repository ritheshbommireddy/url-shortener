const mongoose = require('mongoose');
require('dotenv').config();


async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log('Connected to DB');
    }catch(error){
        console.log("MongoDB Connection failed: ", error);
        process.exit(1);
    }
}

module.exports = connectDB;