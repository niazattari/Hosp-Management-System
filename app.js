const MongoStore = require('connect-mongo');
const messageRoutes = require('./routes/message');
const reviewRoutes = require('./routes/review');
const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const session = require('express-session');
const flash = require('connect-flash');
const helmet = require('helmet');
const morgan = require('morgan');
const methodOverride = require('method-override');
const cookieParser = require('cookie-parser');
const expressLayouts = require('express-ejs-layouts');

const connectDB = require('./config/db');
const globalMiddleware = require('./middleware/globalMiddleware');
const errorHandler = require('./middleware/errorHandler');

const indexRoutes = require('./routes/index');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const bookingRoutes = require('./routes/booking');
const adminRoutes = require('./routes/admin');

dotenv.config();

const app = express();

// Connect database
connectDB();

// Security headers
app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

// Logging
app.use(morgan('dev'));

// Body parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cookies
app.use(cookieParser());

// Method override for PUT/DELETE in forms
app.use(methodOverride('_method'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'supersecretkey',
  resave: false,
  saveUninitialized: false,
  store: new MongoStore({
      mongoUrl: process.env.MONGO_URI
  }),
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24
  }
}));


// Flash messages
app.use(flash());

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// EJS layouts
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Global template variables
app.use(globalMiddleware);

// Routes
app.use('/', indexRoutes);
app.use('/', messageRoutes);
app.use('/reviews', reviewRoutes);
app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/booking', bookingRoutes);
app.use('/admin', adminRoutes);


// 404 handler
app.use((req, res) => {
  res.status(404).render('errors/404', {
    title: 'Page Not Found'
  });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;
