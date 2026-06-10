const express = require('express');
const router = express.Router();

const { submitReview } = require('../controllers/reviewController');
const isAuthenticated = require('../middleware/isAuthenticated');

router.post('/submit', isAuthenticated, submitReview);

module.exports = router;
