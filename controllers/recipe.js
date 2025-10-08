const Recipe = require('../models/Recipe');

// 🧾 Show all public recipes
exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ isPublic: true }).populate('author').lean();
    res.render('home', { user: req.user, recipes });
  } catch (err) {
    console.error(err);
    res.render('error/500');
  }
};

// 👤 Show recipes by logged-in user
exports.getMyRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ author: req.user.id }).lean();
    res.render('dashboard', { user: req.user, recipes });
  } catch (err) {
    console.error(err);
    res.render('error/500');
  }
};

// ➕ Add recipe page
exports.getAddRecipe = (req, res) => {
  res.render('add', { user: req.user });
};

// 📥 Create a new recipe
exports.postAddRecipe = async (req, res) => {
  try {
    await Recipe.create({
      title: req.body.title,
      ingredients: req.body.ingredients.split(',').map(i => i.trim()),
      instructions: req.body.instructions,
      cookingTime: req.body.cookingTime,
      category: req.body.category,
      image: req.body.image,
      author: req.user._id
    });
    res.redirect('/recipes/dashboard');
  } catch (err) {
    console.error(err);
    res.render('error/500');
  }
};

// ✏️ Edit recipe page
exports.getEditRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).lean();
    if (!recipe) return res.render('error/404');
    if (recipe.author.toString() !== req.user.id) return res.redirect('/recipes/dashboard');
    res.render('edit', { recipe });
  } catch (err) {
    console.error(err);
    res.render('error/500');
  }
};

// 💾 Update recipe
exports.updateRecipe = async (req, res) => {
  try {
    let recipe = await Recipe.findById(req.params.id).lean();
    if (!recipe) return res.render('error/404');
    if (recipe.author.toString() !== req.user.id) return res.redirect('/recipes/dashboard');

    recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.redirect('/recipes/dashboard');
  } catch (err) {
    console.error(err);
    res.render('error/500');
  }
};

// ❌ Delete recipe
exports.deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.render('error/404');
    if (recipe.author.toString() !== req.user.id) return res.redirect('/recipes/dashboard');

    await Recipe.deleteOne({ _id: req.params.id });
    res.redirect('/recipes/dashboard');
  } catch (err) {
    console.error(err);
    res.render('error/500');
  }
};




// 👁️ View single recipe
exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('author').lean();
    if (!recipe) return res.render('error/404');
    res.render('view', { recipe, user: req.user });
  } catch (err) {
    console.error(err);
    res.render('error/500');
  }
};
