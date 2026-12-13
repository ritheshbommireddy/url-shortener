const express = require('express');
const connectDB = require("./db");
const app = express();
const url = require("./models/url");
const urlRoute = require('./routes/urlRoute');

app.use(express.json());

app.use('/shorten', urlRoute);

connectDB()
.then(() => {
    app.listen(3030, () => {
        console.log('Server is running on http://localhost:3030');
    });
});