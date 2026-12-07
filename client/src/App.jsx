import { useEffect, useState } from 'react';

function App() {
  const [recipes, setRecipes] = useState([]);

  const fetchData = async () => {
    const res = await fetch('http://localhost:8000/api/recipes');
    const data = await res.json();

    setRecipes(data);
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <main>
      {recipes.map((r) => (
        <h1>{r.id + ' ' + r.title}</h1>
      ))}
    </main>
  );
}

export default App;
