const express = require('express')
const router = express.Router();
const homeController = require('../controllers/home');
const authController = require('../controllers/auth');
const recipeController = require('../controllers/recipe'); // ← IMPORT RECIPE CONTROLLER
const { ensureAuth, ensureGuest } = require('../middleware/auth');

// Home page
router.get('/', homeController.homePage);

// Dashboard (user's own recipes)
router.get('/dashboard', ensureAuth, recipeController.getMyRecipes);

// Authentication routes
router.get('/login', authController.getLogin);
router.post('/login', authController.postLogin);
router.get('/logout', authController.logout);
router.get('/signup', authController.getSignup);
router.post('/signup', authController.postSignup);

module.exports = router;
