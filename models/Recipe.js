const mongoose = require('mongoose');

const RecipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  ingredients: [
    {
      type: String,
      required: true
    }
  ],
  instructions: {
    type: String,
    required: true
  },
  cookingTime: {
    type: Number, // in minutes
    required: false
  },
  category: {
    type: String, // e.g., "Dessert", "Main Course", etc.
    default: 'Other'
  },
  image: {
    type: String, // store image URL or file path
    default: '/public/images/default-recipe.jpg'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // link to the user who created it
    required: true
  },
  likes: {
    type: Number,
    default: 0
  },
  isPublic: {
    type: Boolean,
    default: true
  }
});

module.exports = mongoose.model('Recipe', RecipeSchema);
