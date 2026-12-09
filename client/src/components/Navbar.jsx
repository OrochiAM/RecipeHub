import { NavLink } from 'react-router-dom';
import logoRed from '../assets/logoRed.svg';

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/">
        <div className="logo">
          <img src={logoRed} alt="" />
          <p>RecipeHub</p>
        </div>
      </NavLink>

      <nav>
        <ul>
          <li>
            <NavLink
              end
              to="/"
              className={({ isActive }) => (isActive ? 'active' : null)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              end
              to="/recipes"
              className={({ isActive }) => (isActive ? 'active' : null)}
            >
              Browse
            </NavLink>
          </li>
          <li>
            <NavLink
              end
              to="/publish"
              className={({ isActive }) => (isActive ? 'active' : null)}
            >
              Publish Recipe
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
