import express from 'express';

import { uploadImage } from '../middleware/imageUpload.js';

import {
  createRecipe,
  getRecipeById,
  getRecipes,
  getComments,
  createComment,
} from '../controllers/recipeController.js';

export const recipeRouter = express.Router();

recipeRouter.get('/', getRecipes);
recipeRouter.get('/:recipeId', getRecipeById);
recipeRouter.post('/', uploadImage, createRecipe);
recipeRouter.get('/:recipeId/comments', getComments);
recipeRouter.post('/:recipeId/comments', createComment);
