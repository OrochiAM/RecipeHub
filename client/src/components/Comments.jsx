import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

export default function Comments({ recipeId }) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/recipes/${recipeId}/comments`);
        if (!res.ok) throw new Error('Could not load comments');
        setComments(await res.json());
      } catch (e) {
        console.error(e);
      }
    };

    fetchData();
  }, [recipeId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch(`/api/recipes/${recipeId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Could not post comment');
      setComments((prev) => [data, ...prev]);
      setText('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="comments">
      {user ? (
        <form onSubmit={handleSubmit}>
          <label className="input-label">
            Comment:
            <textarea
              name="comment"
              id="comment"
              placeholder="..."
              maxLength={1000}
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            />
            <button type="submit" disabled={submitting}>
              {submitting ? 'POSTING...' : 'POST'}
            </button>
          </label>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </form>
      ) : (
        <p>
          <NavLink to="/login">Log in</NavLink> to comment.
        </p>
      )}

      <h2>Comments ({comments.length})</h2>
      {comments.map((c) => (
        <div className="comment" key={c.id}>
          <div className="user-info">
            <img src="" alt="" />
          </div>
          <div className="right">
            <NavLink to={`/user/${c.userId}`}>{c.user}:</NavLink>
            <p className="date">
              {new Date(c.createdAt).toLocaleDateString('de-DE')}
            </p>
            <p className="text">{c.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
