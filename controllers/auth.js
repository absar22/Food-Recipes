const User = require('../models/User');
const passport = require('passport');
const bcrypt = require('bcryptjs');
const validator = require('validator');

//  Signup Page
exports.getSignup = (req, res) => {
  res.render('signup');
};

// Register User
exports.postSignup = async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;
  let errors = [];

  //  Check all fields
  if (!username || !email || !password || !confirmPassword) {
    errors.push({ msg: 'Please fill in all fields' });
  }

  //  Validate email format
  if (email && !validator.isEmail(email)) {
    errors.push({ msg: 'Invalid email format' });
  }

  //  Password length
  if (password && password.length < 6) {
    errors.push({ msg: 'Password must be at least 6 characters' });
  }

  //  Confirm password
  if (password && confirmPassword && password !== confirmPassword) {
    errors.push({ msg: 'Passwords do not match' });
  }

  if (errors.length > 0) {
    return res.render('signup', { errors, username, email, password, confirmPassword });
  }

  try {
    //  Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      errors.push({ msg: 'Email already registered' });
      return res.render('signup', { errors, username, email, password, confirmPassword });
    }

    //  Create new user
    const newUser = new User({ username, email, password });
    await newUser.save();

    req.flash('success_msg', 'You are now registered and can log in');
    res.redirect('/login');
  } catch (err) {
    console.error(err);
    res.render('error/500');
  }
};

//  Login Page
exports.getLogin = (req, res) => {
  res.render('login');
};

//  Handle Login
exports.postLogin = (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: '/recipes/dashboard',
    failureRedirect: '/login',
    failureFlash: true,
  })(req, res, next);
};

//  Logout
exports.logout = (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    req.flash('success_msg', 'You are logged out');
    res.redirect('/');
  });
};
