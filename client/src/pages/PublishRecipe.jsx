import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import RecipeForm from '../components/RecipeForm';
import Loader from '../components/Loader';

export default function PublishRecipe() {
  const { id } = useParams();
  const { user } = useAuth();
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        setError('');
        setRecipe(null);
        const res = await fetch(`/api/recipes/${id}`);
        if (!res.ok) return setError('Recipe not found!');
        setRecipe(await res.json());
      } catch {
        setError('Something went wrong!');
      }
    };

    fetchData();
  }, [id]);

  if (!id) return <RecipeForm />;

  if (error)
    return (
      <main className="publish-page">
        <p>{error}</p>
      </main>
    );

  if (!recipe)
    return (
      <main className="publish-page">
        <Loader />
      </main>
    );

  if (recipe.authorId !== user?.id)
    return (
      <main className="publish-page">
        <p>You can only edit your own recipes.</p>
      </main>
    );

  return <RecipeForm key={recipe.id} recipe={recipe} />;
}
