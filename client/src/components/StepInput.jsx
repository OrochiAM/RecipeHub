import { useState } from 'react';
import ImageInput from './ImageInput';

export default function StepInput({
  index,
  step,
  isFirst,
  isLast,
  updateStep,
  removeStep,
  moveStep,
}) {
  const [showImage, setShowImage] = useState(Boolean(step.image));

  return (
    <div className="step-input-container">
      <label className="input-label">
        Step:
        <textarea
          placeholder="e.g. Mix the flour..."
          value={step.text}
          onChange={(e) => updateStep(index, 'text', e.target.value)}
        />
        {showImage && (
          <ImageInput
            name={`stepImage${index}`}
            label="Image (optional):"
            initialUrl={step.image}
          />
        )}
        <button
          type="button"
          className="toggle-image"
          onClick={() => {
            if (showImage) updateStep(index, 'image', null);
            setShowImage((show) => !show);
          }}
        >
          {showImage ? 'Remove Image' : 'Add Image'}
          <span>{showImage ? '−' : '+'}</span>
        </button>
      </label>
      <div className="number-delete">
        <p>#{index + 1}</p>
        <div className="buttons">
          <button
            onClick={() => moveStep(index, 'up')}
            disabled={isFirst}
            className="up"
            type="button"
          >
            ⬆
          </button>
          <button
            onClick={() => moveStep(index, 'down')}
            disabled={isLast}
            className="down"
            type="button"
          >
            ⬇︎
          </button>
          <button
            onClick={() => removeStep(index)}
            disabled={isFirst && isLast}
            className="delete"
            type="button"
          >
            X
          </button>
        </div>
      </div>
    </div>
  );
}
