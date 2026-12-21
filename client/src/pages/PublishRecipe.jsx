import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import useList from '../hooks/useList';

import IngredientInput from '../components/IngredientInput';
import TagInput from '../components/TagInput';
import StepInput from '../components/StepInput';
import TimeInput from '../components/TimeInput';

const newIngredient = () => ({ amount: '', unit: '', name: '' });
const newStep = () => ({ text: '' });

export default function PublishRecipe() {
  const [time, setTime] = useState(0);
  const ingredients = useList(newIngredient);
  const steps = useList(newStep);
  const [tags, setTags] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch('/api/recipes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.get('title'),
          description: form.get('description'),
          totalMinutes: time,
          tags,
          ingredients: ingredients.items,
          steps: steps.items,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Could not publish recipe');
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
              required
            />
          </label>

          <label className="input-label">
            Description:
            <textarea
              name="description"
              id="description"
              placeholder="e.g. Spicy chicken wings..."
              required
            />
          </label>

          <label className="input-label">
            Image:
            <input type="file" name="image" id="image" accept="image/*" />
          </label>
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
              {submitting ? 'Publishing...' : 'Publish'}
              <span>➜</span>
            </button>
          </div>
        </section>
      </form>
    </main>
  );
}
