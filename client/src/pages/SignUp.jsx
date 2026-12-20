import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignUp() {
  const { user, login } = useAuth();
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user)
    return <Navigate to={location.state?.from?.pathname || '/'} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  return (
    <main className="login-page">
      <form onSubmit={handleSubmit}>
        <h2>Sign Up.</h2>

        <div className="name-inputs">
          <label className="input-label">
            First Name:
            <input
              type="text"
              name="username"
              placeholder="e.g. user123"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>

          <label className="input-label">
            Last Name:
            <input
              type="text"
              name="username"
              placeholder="e.g. user123"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>
        </div>

        <label className="input-label">
          Email:
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="e.g. aleksa@recipehub.test"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label className="input-label">
          Password:
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={submitting}>
          {submitting ? (
            'Signing Up...'
          ) : (
            <>
              Sign Up<span>➜</span>
            </>
          )}
        </button>
      </form>
    </main>
  );
}
