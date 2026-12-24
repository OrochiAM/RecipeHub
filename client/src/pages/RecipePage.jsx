import { useEffect, useState } from 'react';
import { useParams, NavLink } from 'react-router-dom';

import Stars from '../components/Stars';
import Tags from '../components/Tags';
import Loader from '../components/Loader';

import { hourFormatString } from '../utils/format';
import Comments from '../components/Comments';

import ClockIcon from '../assets/tags/clock.svg';

export default function RecipePage() {
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);
  const params = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null);
        const res = await fetch(`/api/recipes/${params.id}`);
        if (!res.ok) return setError('Recipe not found!');
        setRecipe(await res.json());
      } catch {
        setError('Something went wrong!');
      }
    };

    fetchData();
  }, [params.id]);

  if (error)
    return (
      <main className="recipe-page">
        <p>{error}</p>
      </main>
    );
  if (!recipe)
    return (
      <main className="recipe-page">
        <Loader />
      </main>
    );

  return (
    <>
      <main className="recipe-page">
        <div className="recipe">
          <div className="recipe-info">
            <div className="recipe-image">
              {recipe.imageUrl && (
                <img src={recipe.imageUrl} alt={recipe.title} />
              )}
            </div>

            <p className="recipe-title">{recipe.title}</p>

            <div className="stars-time">
              <div className="time">
                <img src={ClockIcon} />
                <p>{hourFormatString(recipe.totalMinutes)}</p>
              </div>
              <Stars rating={recipe.rating} />
            </div>

            <NavLink to={`/user/${recipe.authorId}`} className="user">
              by {recipe.author}
            </NavLink>

            <p className="recipe-description">{recipe.description}</p>

            <div className="tags">
              <Tags tags={recipe.tags} variation="with-text" />
            </div>

            <h2>INGREDIENTS:</h2>
            <div className="ingredients">
              <ol>
                {recipe.ingredients.map((i, index) => (
                  <li key={index}>{`${i.name} ${i.amount} ${i.unit}`}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="recipe-steps">
            <h2>Recipe:</h2>
            {recipe.steps.map((s, index) => (
              <div className="step" key={index}>
                <div className="text-section">
                  <p className="index">{index + 1}.</p>
                  <p className="text">{s.text}</p>
                </div>
                {s.image ? <img src={s.image} alt="" /> : null}
              </div>
            ))}
          </div>
        </div>

        <Comments recipeId={recipe.id} />
      </main>
    </>
  );
}
