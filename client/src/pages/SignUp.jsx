import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignUp() {
  const { user, signup } = useAuth();
  const location = useLocation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user)
    return <Navigate to={location.state?.from?.pathname || '/'} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await signup({ firstName, lastName, email, password });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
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
              name="firstName"
              autoComplete="given-name"
              placeholder="e.g. Aleksa"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </label>

          <label className="input-label">
            Last Name:
            <input
              type="text"
              name="lastName"
              autoComplete="family-name"
              placeholder="e.g. Petrović"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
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
            autoComplete="new-password"
            minLength={8}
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
