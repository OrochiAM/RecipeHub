export default function IngredientInput({
  index,
  ingredient,
  isFirst,
  isLast,
  updateIngredient,
  removeIngredient,
  moveIngredient,
}) {
  return (
    <div className="ingredient-input-container">
      <div className="ingredient-input">
        <label className="input-label">
          Amount:
          <input
            type="number"
            min="0"
            placeholder="e.g. 67..."
            value={ingredient.amount}
            onChange={(e) => updateIngredient(index, 'amount', e.target.value)}
          />
        </label>

        <label className="input-label">
          Unit (Optional):
          <input
            type="text"
            placeholder="e.g. grams..."
            value={ingredient.unit}
            onChange={(e) => updateIngredient(index, 'unit', e.target.value)}
          />
        </label>

        <label className="input-label">
          Ingredient:
          <input
            type="text"
            placeholder="e.g. Flour..."
            value={ingredient.name}
            onChange={(e) => updateIngredient(index, 'name', e.target.value)}
          />
        </label>
      </div>

      <div className="number-delete">
        <p>#{index + 1}</p>
        <div className="buttons">
          <button
            onClick={() => moveIngredient(index, 'up')}
            disabled={isFirst}
            className="up"
          >
            ⬆
          </button>
          <button
            onClick={() => moveIngredient(index, 'down')}
            disabled={isLast}
            className="down"
          >
            ⬇︎
          </button>
          <button
            onClick={() => removeIngredient(index)}
            disabled={isFirst && isLast}
            className="delete"
          >
            X
          </button>
        </div>
      </div>
    </div>
  );
}
