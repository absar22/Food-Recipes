const LocalStrategy = require('passport-local').Strategy;
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Load User model
const User = require('../models/User');

module.exports = function (passport) {
  // Local Login Strategy
  passport.use(
    new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
      try {
        // Check if user exists
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
          return done(null, false, { message: `Email ${email} not found` });
        }

        // Match password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return done(null, false, { message: 'Incorrect password' });
        }

        // Success
        return done(null, user);
      } catch (err) {
        console.error(err);
        return done(err);
      }
    })
  );

  // Serialize user (stores user id in session)
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  // Deserialize user (retrieves full user from id)
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
};
// Jobhunt has made me a nocturnal animal.