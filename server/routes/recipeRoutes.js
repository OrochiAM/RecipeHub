import express from 'express';

import { uploadImage } from '../middleware/imageUpload.js';

import {
  createRecipe,
  getRecipeById,
  getRecipes,
  getComments,
  createComment,
  rateRecipe,
  updateRecipe,
} from '../controllers/recipeController.js';

export const recipeRouter = express.Router();

recipeRouter.get('/', getRecipes);
recipeRouter.get('/:recipeId', getRecipeById);
recipeRouter.post('/', uploadImage, createRecipe);
recipeRouter.put('/:recipeId', uploadImage, updateRecipe);
recipeRouter.get('/:recipeId/comments', getComments);
recipeRouter.post('/:recipeId/comments', createComment);
recipeRouter.put('/:recipeId/rating', rateRecipe);
