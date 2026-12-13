const mongoose = require('mongoose');
const userId = 'user_1';
const password = 'user12007';

const connectionLink = `mongodb+srv://${userId}:${password}@cluster0.nwlsxau.mongodb.net/`;

async function connectDB() {
    try{
        await mongoose.connect(connectionLink);
        console.log('Connected to DB');
    }catch(error){
        console.log("MongoDB Connection failed: ", error);
        process.exit(1);
    }
}

module.exports = connectDB;