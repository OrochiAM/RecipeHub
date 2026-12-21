import Tags from './Tags';
import Stars from './Stars';
import { hourFormatString } from '../utils/format';

import ClockImg from '../assets/tags/clock.svg';

export default function Card({ recipe }) {
  return (
    <div className="card">
      <div className="tags-rating">
        <Tags tags={recipe.tags} />
        <Stars rating={recipe.rating} />
      </div>
      {recipe.imageUrl && <img src={recipe.imageUrl} alt="" />}
      <p className="title" title={recipe.title}>
        {recipe.title}
      </p>
      <div className="time-author">
        <div className="recipe-time">
          <img src={ClockImg} alt="" />
          <p>{hourFormatString(recipe.totalMinutes)}</p>
        </div>
        <p>by {recipe.author}</p>
      </div>
    </div>
  );
}
