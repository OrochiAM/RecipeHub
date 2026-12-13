import { useEffect, useState } from 'react';
import Card from '../components/Card';
import { NavLink } from 'react-router-dom';
import TimeInput from '../components/TimeInput';

export default function Browse() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState('');
  const [time, setTime] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/recipes');
        setRecipes(await res.json());
      } catch (e) {
        console.error(e);
      }
    };

    fetchData();
  }, []);

  const filteredRecipes = recipes
    .filter((r) => r.title.toLowerCase().includes(search.trim().toLowerCase()))
    .filter((r) => r.totalMinutes <= time || time == 0);

  return (
    <main className="browse-page">
      <div className="filters">
        <TimeInput time={time} setTime={setTime} max={360} />
      </div>

      <div className="search-cards">
        <div className="search-bar">
          <label className="input-label">
            Search:
            <input
              type="text"
              placeholder="e.g. Chicken Wings"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <button>S</button>
        </div>

        <section
          className="card-container"
          style={{
            justifyContent:
              filteredRecipes.length < 4 ? 'start' : 'space-between',
          }}
        >
          {filteredRecipes.map((r) => (
            <NavLink key={r.id} to={`/recipes/${r.id}`}>
              <Card recipe={r} />
            </NavLink>
          ))}
        </section>
      </div>
    </main>
  );
}
