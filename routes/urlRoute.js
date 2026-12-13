const express = require('express');
const router = express.Router();
const {handleGeneration,handleRedirected} = require("../controller/urlController");

router.get('/:shortId', handleRedirected);
router.post('/', handleGeneration);

module.exports = router;