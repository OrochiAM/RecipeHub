import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Card from '../components/Card';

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
      <h1>{recipe.title}</h1>
      <img src={recipe.image} />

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
      <br></br>
      <div className="tags">
        <h2>TAGS:</h2>
        <h2>{recipe.difficulty}</h2>
        {recipe.tags.map((t) => (
          <h2>{t}</h2>
        ))}
      </div>
      <div className="steps">
        {recipe.steps.map((s, index) => (
          <div className="step">
            <h2>{index + 1}</h2>
            {s.image ? <img src={s.image} /> : null}
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
