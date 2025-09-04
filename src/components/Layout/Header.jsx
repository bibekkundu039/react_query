import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <div className="container">
        <div className="navbar">
          <div className="logo">
            <NavLink to="/">
              <h1>React Query App</h1>
            </NavLink>
          </div>
          <nav>
            <ul>
              <li>
                <NavLink to="/">Home</NavLink>
              </li>
              <li>
                <NavLink to="/trad">Fetch Old</NavLink>
              </li>
              <li>
                <NavLink to="/rq">Fetch New</NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
