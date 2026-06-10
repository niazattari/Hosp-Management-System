const express = require('express');
const router = express.Router();

const { submitContactMessage } = require('../controllers/messageController');

router.post('/contact', submitContactMessage);

module.exports = router;
