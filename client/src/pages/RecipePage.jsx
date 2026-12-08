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
      <main>
        <p>{error}</p>
      </main>
    );
  if (!recipe)
    return (
      <main>
        <p>Loading...</p>
      </main>
    );

  return (
    <main>
      <h1>{recipe.title}</h1>
      <img src={recipe.image} />
      <div className="tags">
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
