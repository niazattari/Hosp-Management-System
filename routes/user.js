const express = require('express');
const router = express.Router();

const { getProfilePage, updateProfile } = require('../controllers/userController');
const isAuthenticated = require('../middleware/isAuthenticated');

router.get('/profile', isAuthenticated, getProfilePage);
router.post('/profile/update', isAuthenticated, updateProfile);

module.exports = router;
