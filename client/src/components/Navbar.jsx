import { NavLink } from 'react-router-dom';
import LogoRed from '../assets/logoRed.svg';
import HomeIcon from '../assets/tags/home.svg';
import SearchIcon from '../assets/tags/search.svg';
import AddIcon from '../assets/tags/add.svg';
import { useState } from 'react';

export default function Navbar() {
  const [shown, setShown] = useState(false);

  const toggleShown = () => {
    setShown((prev) => !prev);
  };
  return (
    <header className="navbar">
      <NavLink to="/">
        <div className="logo">
          <img src={LogoRed} alt="" />
          <p>RecipeHub</p>
        </div>
      </NavLink>

      <button onClick={toggleShown} className={shown ? 'active' : null}>
        🍔
      </button>

      <nav className={shown ? 'shown' : 'not-shown'}>
        <ul>
          <li>
            <NavLink
              end
              to="/"
              className={({ isActive }) => (isActive ? 'active' : null)}
            >
              <img src={HomeIcon} alt="" />
              <p>Home</p>
            </NavLink>
          </li>
          <li>
            <NavLink
              end
              to="/recipes"
              className={({ isActive }) => (isActive ? 'active' : null)}
            >
              <img src={SearchIcon} alt="" />
              <p>Browse</p>
            </NavLink>
          </li>
          <li>
            <NavLink
              end
              to="/publish"
              className={({ isActive }) => (isActive ? 'active' : null)}
            >
              <img src={AddIcon} alt="" />
              <p>Publish Recipe</p>
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
