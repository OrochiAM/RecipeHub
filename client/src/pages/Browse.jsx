import { useEffect, useState } from 'react';
import Card from '../components/Card';
import { NavLink } from 'react-router-dom';

export default function Browse() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('http://localhost:8000/api/recipes');
      const data = await res.json();
      console.log(data);
      setRecipes(data);
    };

    fetchData();
  }, []);

  return (
    <main className="browse-page">
      <h1>BROWSE PAGE</h1>
      <section className="card-container">
        {recipes.map((r) => (
          <NavLink to={`${r.id}`}>
            <Card recipe={r} />
          </NavLink>
        ))}
      </section>
    </main>
  );
}
