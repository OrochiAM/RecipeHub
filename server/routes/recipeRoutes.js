import express from 'express';

import {
  createRecipe,
  getRecipeById,
  getRecipes,
} from '../controllers/recipeController.js';

export const recipeRouter = express.Router();

recipeRouter.get('/', getRecipes);
recipeRouter.get('/:recipeId', getRecipeById);
recipeRouter.post('/', createRecipe);
