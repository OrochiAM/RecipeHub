import { useState } from 'react';
import { hourFormatString } from '../utils/format';

export default function PublishRecipe() {
  const [time, setTime] = useState(0);

  const handleTimeInput = (e) => {
    setTime(e.target.value);
  };

  return (
    <main className="publish-page">
      <h1>PUBLISH RECIPE PAGE</h1>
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
    </main>
  );
}
