import React from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header
      id="header"
      className="header d-flex align-items-center light-background sticky-top"
    >
      <div className="container-fluid position-relative d-flex align-items-center justify-content-between">
        {/* لوگو */}
        <Link to="/" className="logo d-flex align-items-center me-auto me-xl-0">
          <h1 className="sitename">Jalili</h1>
        </Link>

        {/* منو */}
        <nav id="navmenu" className="navmenu">
          <ul>
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/resume"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Resume
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Services
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/projects"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Projects
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Contact
              </NavLink>
            </li>
          </ul>
          <i className="mobile-nav-toggle d-xl-none bi bi-list" />
        </nav>

        {/* شبکه‌های اجتماعی */}
        <div className="header-social-links">
          <a
            href="https://x.com/Mr_Jalili31"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-twitter-x" />
          </a>
          <a
            href="https://t.me/Mr_J3101"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-telegram" />
          </a>
          <a
            href="https://www.linkedin.com/in/merwais-jalili-b2b210270/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-linkedin" />
          </a>
          <a
            href="https://github.com/Mr-J31"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-github" />
          </a>
          <a
            href="https://discord.com/Mr-J31"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-discord" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
