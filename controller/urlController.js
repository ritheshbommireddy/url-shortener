const {setURL, getURL} = require("../models/url");
const crypto = require('crypto');

async function handleGeneration(req,res){
    const {url} = req.body;
    if(!url || typeof url != 'string'){
        return res.status(400).json({
            error : 'A valid URL is required.'
        });
    }

    try{
        const parsedURL = new URL(url);

        if(parsedURL.protocol != "http:" && parsedURL.protocol != "https:"){
            return res.status(400).json({
                error: "Only HTTP or HTTPS URLs are allowed"
            });
        }
    } catch(error){
        return res.status(400).json({
            error : "Invalid URL"
        });
    }
    let retryCount = 1;
    while(retryCount <= 5){
        try{
            const shortId = crypto.randomBytes(6).toString('base64url').slice(0,8);
            await setURL(shortId, url);
            return res.status(201).json({id : shortId});
        }catch(error){
            if(error.code === 11000){
                retryCount++;
            }
            if(error.code !== 11000)
                return res.status(500).json({
                    error : "Failed to create URL"
            });
        }
    }
    return res.status(500).json({
        error: "Could not generate a unique short URL after 5 attempts"
    });
}

async function handleRedirected(req,res){
    const{shortId} = req.params;
    try{
        const entry = await getURL(shortId);
        if(!entry){
            return res.status(404).json({error: 'Short URL not found'});
        }
        return res.redirect(entry.redirectURL);
    }catch(error){
        return res.status(500).json({error: 'Server Error'});
    }
}

module.exports = {
    handleGeneration,
    handleRedirected,
};

