const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipe'); 
const { ensureAuth } = require('../middleware/auth');


// Public recipes
router.get('/', recipeController.getAllRecipes);

// Dashboard - user’s own recipes
router.get('/dashboard', ensureAuth, recipeController.getMyRecipes);

// Add recipe
router.get('/add', ensureAuth, recipeController.getAddRecipe);
router.post('/add', ensureAuth, recipeController.postAddRecipe);

// Edit recipe
router.get('/edit/:id', ensureAuth, recipeController.getEditRecipe);
router.post('/edit/:id', ensureAuth, recipeController.updateRecipe);

// Delete recipe
router.post('/delete/:id', ensureAuth, recipeController.deleteRecipe);

// View single recipe
router.get('/:id', recipeController.getRecipeById);

module.exports = router;
