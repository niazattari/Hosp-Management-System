const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('userId')
      .sort({ createdAt: -1 })
      .limit(6)
      .lean();

    res.render('index', {
      title: 'Home',
      reviews: reviews || []
    });
  } catch (error) {
    console.error('Home page error:', error.message);

    res.render('index', {
      title: 'Home',
      reviews: []
    });
  }
});

router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About'
  });
});

router.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Contact'
  });
});

module.exports = router;
