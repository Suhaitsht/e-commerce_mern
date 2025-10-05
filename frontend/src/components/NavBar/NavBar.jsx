import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  const navElements = [
    {
      path: "/",
      navLinks: "Home",
    },
    {
      path: "/shope",
      navLinks: "Shope",
    },
    {
      path: "/pages",
      navLinks: "Pages",
    },
    {
      path: "/contact",
      navLinks: "Contact",
    },
  ];

  return (
    <header className="fixed-nav-bar w-nav">
      <nav className="max-w-screen-2xl mx-auto px-4 flex justify-between items-center">
        <ul className="nav__links">
          {navElements.map((nav, index) => (
            <li key={index}>
              <Link to={nav.path}>{nav.navLinks}</Link>
            </li>
          ))}
        </ul>

        {/* Logo */}
        <div className="nav__logo">
          <Link to="/">
            Lebaba <span>.</span>
          </Link>
        </div>

        {/* nav icons */}
        <div className="nav__icons relative">
          <span>
            <Link to="/search">
              <i className="ri-search-line"></i>
            </Link>
          </span>
          <span>
            <button className="hover:text-primary">
              <i className="ri-shopping-bag-line"></i>
              <sup className="text-sm inline-block px-1.5  text-white rounded-full  bg-primary text-center">
                0
              </sup>
            </button>
          </span>
          <span>
            <Link to="/search">
              <i className="ri-user-line"></i>
            </Link>
          </span>
        </div>
      </nav>
    </header>
  );
}
