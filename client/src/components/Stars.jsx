import { useState } from 'react';

import StarFilledImg from '../assets/tags/starFilled.svg';
import StarNoFillImg from '../assets/tags/starNoFill.svg';

export default function Stars({ rating, count, onRate }) {
  const [hover, setHover] = useState(0);
  const interactive = Boolean(onRate);
  const shown = interactive && hover ? hover : Math.round(rating ?? 0);

  return (
    <div
      className={interactive ? 'stars interactive' : 'stars'}
      title={
        interactive
          ? 'Rate this recipe'
          : rating == null
            ? 'No ratings yet'
            : `${rating}/5`
      }
      onMouseLeave={() => setHover(0)}
    >
      {count != null && <span className="count">({count})</span>}

      {[1, 2, 3, 4, 5].map((i) => {
        const src = i <= shown ? StarFilledImg : StarNoFillImg;

        return interactive ? (
          <button
            key={i}
            type="button"
            aria-label={`Rate ${i} out of 5`}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(0)}
            onClick={() => onRate(i)}
          >
            <img src={src} alt="" />
          </button>
        ) : (
          <img key={i} src={src} alt="" />
        );
      })}
    </div>
  );
}
