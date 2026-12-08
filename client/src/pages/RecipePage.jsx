import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/Card';
import Stars from '../components/Stars';
import { hourFormatString } from '../utils/format';

export default function RecipePage() {
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);
  const params = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`http://localhost:8000/api/recipes/${params.id}`);
      if (!res.ok) return setError('Recipe not found!');
      const data = await res.json();
      setRecipe(data);
    };

    fetchData();
  }, []);

  if (error)
    return (
      <main className="recipe-page">
        <p>{error}</p>
      </main>
    );
  if (!recipe)
    return (
      <main className="recipe-page">
        <p>Loading...</p>
      </main>
    );

  return (
    <main className="recipe-page">
      <div className="recipe-info">
        <div className="recipe-image">
          <img src={recipe.image} />
        </div>
        <p className="recipe-title">{recipe.title}</p>

        <div className="stars-time">
          <Stars rating={recipe.rating} />
          <p>{hourFormatString(recipe.totalMinutes)}</p>
        </div>

        <p className="recipe-description">{recipe.description}</p>

        <div className="tags">
          <h2>TAGS:</h2>
          <h2>{recipe.difficulty}</h2>
          {recipe.tags.map((t) => (
            <h2>{t}</h2>
          ))}
        </div>

        <div className="ingredients">
          <h2>INGREDIENTS:</h2>
          <ol>
            {recipe.ingredients.map((i) => (
              <li>
                <h2>{`${i.name} ${i.amount}${i.unit}`}</h2>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="recipe-steps">
        <h2>Recipe:</h2>
        {recipe.steps.map((s, index) => (
          <div className="step">
            <div className="text-section">
              <p className="index">{index + 1}.</p>
              <p className="text">{s.text}</p>
            </div>
            {s.image ? <img src={s.image} /> : null}
          </div>
        ))}
      </div>
    </main>
  );
}
