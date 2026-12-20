const express = require('express');
const app = express();
const urlRoute = require('./routes/urlRoute');

app.use(express.json());
app.use('/shorten', urlRoute);

module.exports = app;