const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'production'
      ? 'Something went wrong. Please try again later.'
      : err.message || 'Internal Server Error';

  res.status(statusCode).render('errors/500', {
    title: 'Server Error',
    message
  });
};

module.exports = errorHandler;
