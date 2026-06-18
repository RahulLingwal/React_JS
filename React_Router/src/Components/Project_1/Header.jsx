import React from "react";
import { NavLink, Link, useNavigate, Navigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function handleClick() {
    navigate("/login");
  }
  return (
    <>
      <header>
        <nav>
          <div className="logo">
            <h2 style={{ color: "#d90429" }}>Automotive</h2>
          </div>
          <ul className="nav-list">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-element-active" : "nav-element"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "nav-element-active" : "nav-element"
                }
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "nav-element-active" : "nav-element"
                }
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/param/200"
                className={({ isActive }) =>
                  isActive ? "nav-element-active" : "nav-element"
                }
              >
                Params
              </NavLink>
            </li>
          </ul>

          <div className="auth-btn">
            <button onClick={handleClick}>Login</button>
            <button>Signin</button>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
