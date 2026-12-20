const express = require('express');
const connectDB = require("./db");
const app = express();
const urlRoute = require('./routes/urlRoute');

app.use(express.json());

app.use('/shorten', urlRoute);

async function startServer(){
    try{
        await connectDB();

        app.listen(3030, () => {
            console.log('Server is running on http://localhost:3030');
        });
    }catch(error){
        console.error('Server startup failed:',error.message);
        process.exit(1);
    }
}

startServer();
