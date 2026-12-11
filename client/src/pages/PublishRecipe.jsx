import { useState } from 'react';
import { hourFormatString } from '../utils/format';
import IngredientInput from '../components/IngredientInput';
import StepInput from '../components/StepInput';
import useList from '../hooks/useList';

const newIngredient = () => ({ amount: '', unit: '', name: '' });
const newStep = () => ({ text: '' });

export default function PublishRecipe() {
  const [time, setTime] = useState(0);
  const ingredients = useList(newIngredient);
  const steps = useList(newStep);

  const handleTimeInput = (e) => {
    setTime(Number(e.target.value));
  };

  return (
    <main className="publish-page">
      <section className="general-info">
        <h2>General.</h2>
        <label htmlFor="title" className="input-label">
          Recipe Title:
          <input
            type="text"
            name="title"
            id="title"
            placeholder="e.g. Chicken Wings..."
          />
        </label>

        <label htmlFor="description" className="input-label">
          Description:
          <textarea
            name="description"
            id="description"
            placeholder="e.g. Spicy chicken wings..."
          />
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
          <button className="add-ingredient" onClick={ingredients.add}>
            Add Ingredient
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
          <button className="add-step" onClick={steps.add}>
            Add Step
          </button>
        </div>
      </section>

      <section className="other-info">
        <h2>Other.</h2>
        <label htmlFor="time" className="input-label">
          Time:
          <div className="slider-time">
            <input
              type="range"
              name="time"
              id="time"
              step="15"
              max="300"
              className="time"
              value={time}
              onChange={handleTimeInput}
            />
            <output id="out" htmlFor="time">
              {hourFormatString(time)}
            </output>
          </div>
        </label>
      </section>
    </main>
  );
}
