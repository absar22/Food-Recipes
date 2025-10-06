module.exports = {
  // Protect routes - only logged-in users can access
  ensureAuth: function (req, res, next) {
    if (req.isAuthenticated()) {
      return next();
    } else {
      req.flash('error_msg', 'Please log in to view that resource');
      res.redirect('/');
    }
  },

  // Redirect logged-in users away from login/signup pages
  ensureGuest: function (req, res, next) {
    if (!req.isAuthenticated()) {
      return next();
    } else {
      res.redirect('/dashboard');
    }
  }
};
