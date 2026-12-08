import { NavLink } from 'react-router-dom';
import logoRed from '../assets/logoRed.svg';

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/">
        <div className="logo">
          <img src={logoRed} alt="" />
          <p>RecipeHub</p>
        </div>{' '}
      </NavLink>

      <nav>
        <ul>
          <li>
            <NavLink to="/">HOME </NavLink>
          </li>
          <li>
            <NavLink to="/recipes">BROWSE</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
