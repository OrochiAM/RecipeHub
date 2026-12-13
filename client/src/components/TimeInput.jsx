import { hourFormatString } from '../utils/format';

export default function TimeInput({ time, setTime, max = 300 }) {
  const handleTimeInput = (e) => {
    setTime(Number(e.target.value));
  };

  return (
    <label htmlFor="time" className="input-label">
      Time:
      <div className="slider-time">
        <input
          type="range"
          name="time"
          id="time"
          step="15"
          max={max}
          className="time"
          value={time}
          onChange={handleTimeInput}
        />
        <output id="out" htmlFor="time">
          {hourFormatString(time)}
        </output>
      </div>
    </label>
  );
}
