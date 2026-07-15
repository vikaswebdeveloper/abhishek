import React, { useState } from "react";
import "../styles/navbar.css";
import { Link } from "react-router-dom";
import logo from "../constants/images/logo.jpg";

const Navbar = () => {
  const [navbarClass, setIsNavbarClass] = useState(false);
  const [hamburgerClass, setIsHamburgerClass] = useState(false);

  const toggleNav = () => {
    setIsHamburgerClass(!hamburgerClass);
    setIsNavbarClass(!navbarClass);
  };
  return (
    <>
      <nav>
        <div className="logo">
          <a href="/">
            <img src={logo} alt="logo" />
          </a>
        </div>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/t&c">T&C</Link>
          </li>
          <li>
            <Link to="/product">Product</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>
        <div
          className={`hamburger ${hamburgerClass ? "hamburger-active" : ""}`}
          onClick={toggleNav}
        >
          <span className="line"></span>
          <span className="line"></span>
          <span className="line"></span>
        </div>
      </nav>
      <div className={`menubar ${navbarClass ? "active" : ""}`}>
        <ul>
          <li>
            <Link to="/" onClick={toggleNav}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/t&c" onClick={toggleNav}>
              T&C
            </Link>
          </li>
          <li>
            <Link to="/product" onClick={toggleNav}>
              Product
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={toggleNav}>
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
