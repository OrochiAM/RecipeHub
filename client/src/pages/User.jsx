import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Loader from '../components/Loader';

export default function User() {
  const params = useParams();
  const { user: me } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  const id = params.id ?? me.id;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null);
        setProfile(null);
        const res = await fetch(`/api/users/${id}`);
        if (!res.ok) return setError('User not found!');
        setProfile(await res.json());
      } catch {
        setError('Something went wrong!');
      }
    };

    fetchData();
  }, [id]);

  if (error)
    return (
      <main>
        <p>{error}</p>
      </main>
    );
  if (!profile)
    return (
      <main>
        <Loader />
      </main>
    );

  return (
    <main className="user-page">
      <h1>
        {profile.firstName} {profile.lastName}
      </h1>
      <br />
      <h2>Recipes ({profile.recipes.length}):</h2>
      <section className="card-container">
        {profile.recipes.map((r) => (
          <Card key={r.id} recipe={r} />
        ))}
      </section>
    </main>
  );
}
