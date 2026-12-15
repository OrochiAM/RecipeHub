import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

import Card from '../components/Card';
import TimeInput from '../components/TimeInput';
import TagInput from '../components/TagInput';
import Loader from '../components/Loader';

export default function Browse() {
  const [recipes, setRecipes] = useState(null);
  const [search, setSearch] = useState('');
  const [time, setTime] = useState(0);
  const [tags, setTags] = useState([]);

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
    ?.filter(
      (r) =>
        r.title.toLowerCase().includes(search.trim().toLowerCase()) ||
        r.author.toLowerCase().includes(search.trim().toLowerCase()),
    )
    .filter((r) => r.totalMinutes <= time || time == 0)
    .filter((r) =>
      tags.every((tag) => r.tags.includes(tag) || r.difficulty === tag),
    );

  if (!recipes)
    return (
      <main className="recipe-page">
        <Loader />
      </main>
    );

  return (
    <main className="browse-page">
      <aside className="filters">
        <h3>Time:</h3>
        <TimeInput time={time} setTime={setTime} max={360} />
        <h3>Tags:</h3>
        <TagInput tags={tags} setTags={setTags} />
      </aside>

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
