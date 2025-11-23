import React from "react";
import "./Footer.css";
import logo from "../images/movie-logo.svg";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img src={logo} alt="Movie App Logo" />
          <h3>Movie App</h3>
        </div>

        <ul className="footer-links">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/movies">Movies</a>
          </li>
          <li>
            <a href="/tvshows">TV Shows</a>
          </li>
          <li>
            <a href="/trending">Trending</a>
          </li>
          <li>
            <a href="/favorites">Favorites</a>
          </li>
        </ul>

        <p className="footer-copy">© 2025 Movie App — All rights reserved.</p>
      </div>
    </footer>
  );
}
