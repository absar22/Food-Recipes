const express = require('express');
const app = express();
const mongoose = require('mongoose');
const connectDB = require('./config/database');
const logger = require('morgan');
const passport = require('passport');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: './config/.env' });

// Passport config
require('./config/passport')(passport);

// Routes
const mainRoutes = require('./routes/mainRoutes');
const recipeRoutes = require('./routes/recipeRoutes');




// Connect to MongoDB
connectDB();

// View engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(logger('dev'));

// Sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.DB_STRING }),
  })
);

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Flash messages
app.use(flash());
app.use((req, res, next) => {
  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  res.locals.error = req.flash('error');
  res.locals.user = req.user || null; // make user available in views
  next();
});

// Routes
app.use('/', mainRoutes);   // home 
app.use('/recipes', recipeRoutes);


// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on PORT: ${PORT}`));
