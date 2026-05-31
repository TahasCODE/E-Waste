const express = require('express');
const router = express.Router();
const { classifyImage } = require('../controllers/classifyImageController');

router.post('/classify-image', classifyImage);

module.exports = router;
