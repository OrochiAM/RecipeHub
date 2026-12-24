import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import LogoRed from '../assets/logoRed.svg';
import HomeIcon from '../assets/tags/home.svg';
import SearchIcon from '../assets/tags/search.svg';
import AddIcon from '../assets/tags/add.svg';
import UserIcon from '../assets/tags/user.svg';
import LoginIcon from '../assets/tags/login.svg';
import LogoutIcon from '../assets/tags/logout.svg';
import BurgerIcon from '../assets/burger/burger-whole.svg';

export default function Navbar() {
  const [shown, setShown] = useState(false);
  const { user, loading, logout } = useAuth();
  const { pathname } = useLocation();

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

      <button
        onClick={toggleShown}
        className={shown ? 'active hamburger-btn' : 'hamburger-btn'}
      >
        <img src={BurgerIcon} alt="" />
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

          {!loading && (
            <>
              {user ? (
                <li className="user-menu">
                  <input
                    key={pathname}
                    type="checkbox"
                    id="user-toggle"
                    className="user-toggle"
                    aria-label="Account menu"
                  />
                  <label htmlFor="user-toggle" className="user-btn">
                    <img src={UserIcon} alt="" />
                  </label>
                  <label
                    htmlFor="user-toggle"
                    className="user-overlay"
                    aria-hidden="true"
                  ></label>

                  <ul className="user-dropdown">
                    <li>
                      <NavLink
                        end
                        to="/publish"
                        className={({ isActive }) =>
                          isActive ? 'active' : null
                        }
                      >
                        <img src={AddIcon} alt="" />
                        <p>Publish Recipe</p>
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        end
                        to="/user/me"
                        className={({ isActive }) =>
                          isActive ? 'active' : null
                        }
                      >
                        <img src={UserIcon} alt="" />
                        <p>My Account</p>
                      </NavLink>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="logout-btn"
                        onClick={logout}
                      >
                        <img src={LogoutIcon} alt="" />
                        <p>Logout</p>
                      </button>
                    </li>
                  </ul>
                </li>
              ) : (
                <>
                  <li>
                    <NavLink
                      end
                      to="/signup"
                      className={({ isActive }) => (isActive ? 'active' : null)}
                    >
                      <img src={AddIcon} alt="" />
                      <p>Sign Up</p>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      end
                      to="/login"
                      className={({ isActive }) => (isActive ? 'active' : null)}
                    >
                      <img src={LoginIcon} alt="" />
                      <p>Login</p>
                    </NavLink>
                  </li>
                </>
              )}
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
