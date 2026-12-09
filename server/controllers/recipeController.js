import recipes from '../data/recipes.js';

export const getRecipes = (req, res) => {
  console.log(`REQUESTED ALL RECIPES.`);
  res.json(recipes);
};

export const getRecipeById = (req, res) => {
  const { recipeId } = req.params;

  console.log(`REQUESTED RECIPE ID: ${recipeId}`);
  let filteredRecipes = recipes.find((r) => r.id == recipeId);

  res.json(filteredRecipes);
};
