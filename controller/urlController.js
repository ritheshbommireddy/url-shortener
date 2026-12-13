const express = require('express');
const {setURL, getURL} = require("../models/url");
const crypto = require('crypto');

async function handleGeneration(req,res){
    const {url} = req.body;
    const shortId = crypto.randomBytes(6).toString('base64url').slice(0,8);
    try{
        await setURL(shortId, url);
        return res.status(200).json({id: shortId});
    }catch(error){
        return res.status(500).json({error : 'Failed to create URL'});
    }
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

