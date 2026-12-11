export default function StepInput({
  index,
  step,
  isFirst,
  isLast,
  updateStep,
  removeStep,
  moveStep,
}) {
  return (
    <div className="step-input-container">
      <label className="input-label">
        Step:
        <textarea
          placeholder="e.g. Mix the flour..."
          value={step.text}
          onChange={(e) => updateStep(index, 'text', e.target.value)}
        />
      </label>
      <div className="number-delete">
        <p>#{index + 1}</p>
        <div className="buttons">
          <button
            onClick={() => moveStep(index, 'up')}
            disabled={isFirst}
            className="up"
          >
            ⬆
          </button>
          <button
            onClick={() => moveStep(index, 'down')}
            disabled={isLast}
            className="down"
          >
            ⬇︎
          </button>
          <button
            onClick={() => removeStep(index)}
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
