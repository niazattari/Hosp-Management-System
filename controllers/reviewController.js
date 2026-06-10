const Review = require('../models/Review');

const submitReview = async (req, res) => {
  try {
    const { rating, review } = req.body;

    if (!rating || !review) {
      req.flash('error_msg', 'Rating and review are required');
      return res.redirect('/');
    }

    await Review.create({
      userId: req.session.user.id,
      rating: Number(rating),
      review
    });

    req.flash('success_msg', 'Review submitted successfully');
    res.redirect('/');
  } catch (error) {
    console.error('Submit review error:', error.message);
    req.flash('error_msg', 'Could not submit review');
    res.redirect('/');
  }
};

module.exports = {
  submitReview
};
