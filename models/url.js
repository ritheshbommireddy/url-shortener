const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    shortId : {
        type: String,
        required : true,
        unique: true
    },
    redirectURL: {
        type: String,
        required: true,
    }
});

const URL = mongoose.model("url", urlSchema);

async function setURL(shortId, redirectURL){
    try{
        const entry = await URL.create({
            shortId,
            redirectURL
        });
        return entry;
    }catch(error){
        throw new Error(`Failed to save URL: ${error.message}`);
    }
}

async function getURL(shortId){
    try{
        const entry = await URL.findOne({shortId});
        return entry;
    }catch(error){
        throw new Error(`Failed to fetch URL: ${error.message}`);
    }
}


module.exports = {
    URL,
    setURL,
    getURL,
};