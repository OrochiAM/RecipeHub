import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

import Card from '../components/Card';
import Loader from '../components/Loader';
import { useAuth } from '../context/AuthContext';

const TICKER = [
  'Weeknight dinners',
  'Family favorites',
  'Under 30 minutes',
  'Comfort food',
  'Step by step',
  "Chef's kiss",
  'Made by cooks like you',
];

const STEPS = [
  {
    title: 'Find it',
    text: 'Search by name, cooking time or tag and narrow it down to what fits tonight.',
  },
  {
    title: 'Cook it',
    text: 'Clear ingredients and step-by-step instructions, with photos where they help.',
  },
  {
    title: 'Rate it',
    text: 'Leave a rating and a comment so the next cook knows what to expect.',
  },
];

export default function Home() {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/recipes');
        if (!res.ok) throw new Error('Failed to load recipes');

        const data = await res.json();
        setRecipes([...data].sort((a, b) => b.id - a.id).slice(0, 4));
      } catch (e) {
        console.error(e);
        setRecipes([]);
      }
    };

    fetchData();
  }, []);

  return (
    <main className="home-page">
      <header>
        <div className="hero-text">
          <h1>
            Dinner Was <span>Never</span> Easier
          </h1>
          <p className="lead">
            Discover recipes from home cooks, follow them step by step and share
            your own favorites.
          </p>
          <div className="cta">
            <NavLink to="/recipes" className="cta-link primary">
              Browse Recipes<span>➜</span>
            </NavLink>
            <NavLink
              to={user ? '/publish' : '/signup'}
              className="cta-link secondary"
            >
              {user ? 'Publish Yours' : 'Join Free'}
              <span>+</span>
            </NavLink>
          </div>
        </div>

        <div className="stickers" aria-hidden="true">
          <span className="sticker s1">30 min</span>
          <span className="sticker s2">Chef's kiss</span>
          <span className="sticker s3">Seconds, please</span>
          <span className="sticker s4">Table for four</span>
          <span className="sticker s5">Easy</span>
        </div>

        <div className="ticker" aria-hidden="true">
          <div className="track">
            {[...TICKER, ...TICKER].map((word, i) => (
              <span key={i}>{word} ✦</span>
            ))}
          </div>
        </div>
      </header>

      <section className="red">
        <h2>How it works.</h2>
        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <article className="step-card" key={s.title}>
              <p className="number">{i + 1}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="not-red">
        <div className="section-head">
          <h2>Fresh from the kitchen.</h2>
          <NavLink to="/recipes" className="see-all">
            See all recipes<span>➜</span>
          </NavLink>
        </div>

        {!recipes ? (
          <Loader />
        ) : recipes.length ? (
          <div className="home-cards">
            {recipes.map((r) => (
              <Card key={r.id} recipe={r} />
            ))}
          </div>
        ) : (
          <p>No recipes yet. Be the first to publish one!</p>
        )}

        <div className="join-banner">
          <div>
            <h3>Got a recipe of your own?</h3>
            <p>Publish it in a few minutes and let others cook it.</p>
          </div>
          <NavLink
            to={user ? '/publish' : '/signup'}
            className="cta-link primary"
          >
            {user ? 'Publish Recipe' : 'Sign Up'}
            <span>➜</span>
          </NavLink>
        </div>
      </section>
    </main>
  );
}
