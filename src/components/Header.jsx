import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import { Container } from "react-bootstrap";

import logo from "../images/movie-logo.svg";
import avatar from "../images/avatar.jpg.jpg";

export function Header() {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [showAccount, setShowAccount] = useState(false); // dropdown
  const accountRef = useRef(null);

  function toggleMenu() {
    setIsOpen((prev) => !prev);
  }

  function toggleAccount() {
    setShowAccount((prev) => !prev);
  }

  // CLICK ÎN AFARA DROPDOWN-ULUI -> ÎL ÎNCHIDE
  useEffect(() => {
    function handleClickOutside(e) {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setShowAccount(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar-container">
        <Container className="nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <img src={logo} alt="Movie Logo" />
          </Link>

          {/* Desktop Menu */}
          <ul className="nav-menu desktop-menu">
            <li>
              <Link to="/">HOME</Link>
            </li>
            <li>
              <Link to="/movies">MOVIES</Link>
            </li>
            <li>
              <Link to="/tvshows">TVSHOWS</Link>
            </li>
            <li>
              <Link to="/trending">TRENDING</Link>
            </li>
            <li>
              <Link to="/favorites">FAVORITES</Link>
            </li>

            {/* ACCOUNT DROPDOWN */}
            <li className="account-wrapper" ref={accountRef}>
              <img
                src={avatar}
                alt="User"
                className="avatar-icon"
                onClick={toggleAccount}
              />

              {showAccount && (
                <div className="account-dropdown">
                  <Link to="/settings">Settings</Link>
                  <button className="logout-btn">Log Out</button>
                </div>
              )}
            </li>
          </ul>

          {/* Mobile icon */}
          <div className="menu-icon" onClick={toggleMenu}>
            ☰
          </div>
        </Container>

        {/* Mobile Menu */}
        <ul className={`mobile-menu ${isOpen ? "open" : ""}`}>
          <li>
            <Link to="/" onClick={toggleMenu}>
              HOME
            </Link>
          </li>
          <li>
            <Link to="/movies" onClick={toggleMenu}>
              MOVIES
            </Link>
          </li>
          <li>
            <Link to="/tvshows" onClick={toggleMenu}>
              TVSHOWS
            </Link>
          </li>
          <li>
            <Link to="/trending" onClick={toggleMenu}>
              TRENDING
            </Link>
          </li>
          <li>
            <Link to="/favorites" onClick={toggleMenu}>
              FAVORITES
            </Link>
          </li>

          {/* Avatar și dropdown și pe mobil */}
          <div className="mobile-account">
            <img
              src={avatar}
              className="avatar-icon"
              onClick={toggleAccount}
              alt="User"
            />

            {showAccount && (
              <div className="account-dropdown mobile">
                <Link to="/settings">Settings</Link>
                <button className="logout-btn">Log Out</button>
              </div>
            )}
          </div>
        </ul>
      </nav>
    </header>
  );
}
