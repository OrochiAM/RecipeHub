import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import useList from '../hooks/useList';

import IngredientInput from './IngredientInput';
import TagInput from './TagInput';
import StepInput from './StepInput';
import TimeInput from './TimeInput';
import ImageInput from './ImageInput';

const newIngredient = () => ({ amount: '', unit: '', name: '' });
const newStep = () => ({ text: '', image: null });

export default function RecipeForm({ recipe }) {
  const [time, setTime] = useState(recipe?.totalMinutes ?? 0);
  const ingredients = useList(newIngredient, recipe?.ingredients);
  const steps = useList(newStep, recipe?.steps);
  const [tags, setTags] = useState(recipe?.tags ?? []);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    form.set('totalMinutes', time);
    form.set('tags', JSON.stringify(tags));
    form.set('ingredients', JSON.stringify(ingredients.items));
    form.set(
      'steps',
      JSON.stringify(
        steps.items.map(({ text, image }) => ({ text, image: image ?? null })),
      ),
    );

    try {
      const res = await fetch(
        recipe ? `/api/recipes/${recipe.id}` : '/api/recipes',
        { method: recipe ? 'PUT' : 'POST', body: form },
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Could not save recipe');
      navigate(`/recipes/${data.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="publish-page">
      <form onSubmit={handleSubmit} style={{ display: 'contents' }}>
        <section className="general-info">
          <h2>General.</h2>

          <label className="input-label">
            Recipe Title:
            <input
              type="text"
              name="title"
              id="title"
              placeholder="e.g. Chicken Wings..."
              defaultValue={recipe?.title}
              required
            />
          </label>

          <label className="input-label">
            Description:
            <textarea
              name="description"
              id="description"
              placeholder="e.g. Spicy chicken wings..."
              defaultValue={recipe?.description}
              required
            />
          </label>

          <ImageInput initialUrl={recipe?.hasImage ? recipe.imageUrl : ''} />

          {recipe?.hasImage && (
            <label className="input-label">
              <span>
                <input type="checkbox" name="removeImage" /> Remove current
                image
              </span>
            </label>
          )}
        </section>

        <section className="preparation-info">
          <h2>Preparation.</h2>

          <h3>Ingredients:</h3>
          <div className="ingredients">
            {ingredients.items.map((ingredient, index) => (
              <IngredientInput
                key={ingredient.id}
                index={index}
                ingredient={ingredient}
                isFirst={index === 0}
                isLast={index === ingredients.items.length - 1}
                updateIngredient={ingredients.update}
                removeIngredient={ingredients.remove}
                moveIngredient={ingredients.move}
              />
            ))}

            <button
              type="button"
              className="add-ingredient"
              onClick={ingredients.add}
            >
              Add Ingredient<span>+</span>
            </button>
          </div>

          <h3>Steps:</h3>

          <div className="steps">
            {steps.items.map((step, index) => (
              <StepInput
                key={step.id}
                index={index}
                step={step}
                isFirst={index === 0}
                isLast={index === steps.items.length - 1}
                updateStep={steps.update}
                removeStep={steps.remove}
                moveStep={steps.move}
              />
            ))}

            <button type="button" className="add-step" onClick={steps.add}>
              Add Step<span>+</span>
            </button>
          </div>
        </section>

        <section className="other-info">
          <div className="input">
            <h2>Other.</h2>
            <TimeInput time={time} setTime={setTime} />
            <TagInput tags={tags} setTags={setTags} />
          </div>
          <div className="publish">
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={submitting} className="publish-btn">
              {submitting ? 'Saving...' : recipe ? 'Save Changes' : 'Publish'}
              <span>➜</span>
            </button>
          </div>
        </section>
      </form>
    </main>
  );
}
