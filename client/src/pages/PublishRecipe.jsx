import { useState } from 'react';
import { hourFormatString } from '../utils/format';
import IngredientInput from '../components/IngredientInput';

export default function PublishRecipe() {
  const [time, setTime] = useState(0);

  const handleTimeInput = (e) => {
    setTime(e.target.value);
  };

  const newIngredient = () => ({
    amount: '',
    unit: '',
    name: '',
  });

  const [ingredients, setIngredients] = useState([newIngredient()]);

  const addIngredient = () =>
    setIngredients((prev) => [...prev, newIngredient()]);

  const removeIngredient = (index) =>
    setIngredients((prev) => prev.filter((_, i) => i !== index));

  const updateIngredient = (index, field, value) =>
    setIngredients((prev) =>
      prev.map((ing, i) => (i === index ? { ...ing, [field]: value } : ing)),
    );

  const moveIngredient = (id, way) => {
    setIngredients((prev) => {
      const target = way === 'up' ? id - 1 : id + 1;
      if (target < 0 || target >= prev.length) return prev;

      const next = [...prev];
      [next[id], next[target]] = [next[target], next[id]];
      return next;
    });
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
            placeholder="e.g. Chicken WIngs..."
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
          {ingredients.map((ingredient, index) => (
            <IngredientInput
              key={ingredient.id}
              index={index}
              ingredient={ingredient}
              isFirst={index === 0}
              isLast={index === ingredients.length - 1}
              updateIngredient={updateIngredient}
              removeIngredient={removeIngredient}
              moveIngredient={moveIngredient}
            />
          ))}
          <button className="add-ingredient" onClick={addIngredient}>
            Add Ingredient
          </button>
        </div>
      </section>

      <section className="other-info">
        <h2>Other.</h2>
        <label htmlFor="range" className="input-label">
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
            <output id="out" for="time">
              {hourFormatString(time)}
            </output>
          </div>
        </label>
      </section>
    </main>
  );
}
