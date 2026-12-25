import Tags from './Tags';
import Stars from './Stars';
import { hourFormatString } from '../utils/format';

import ClockImg from '../assets/tags/clock.svg';
import { NavLink } from 'react-router-dom';

export default function Card({ recipe }) {
  return (
    <div className="card">
      <NavLink key={recipe.id} to={`/recipes/${recipe.id}`}>
        <div className="tags-rating">
          <Tags tags={recipe.tags} />
          <Stars rating={recipe.rating} count={recipe.ratingCount} />
        </div>
        {recipe.imageUrl && <img src={recipe.imageUrl} alt="" />}
        <p className="title" title={recipe.title}>
          {recipe.title}
        </p>
      </NavLink>
      <div className="time-author">
        <div className="recipe-time">
          <img src={ClockImg} alt="" />
          <p>{hourFormatString(recipe.totalMinutes)}</p>
        </div>
        <p>
          <NavLink to={`/user/${recipe.authorId}`}>by {recipe.author}</NavLink>
        </p>
      </div>
    </div>
  );
}
