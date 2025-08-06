import { useState } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="sm:px-32 sm:py-6 p-4 overflow-x-hidden">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">Abdikani</h1>

        {/* Hamburger menu for mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden block text-2xl"
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        {/* Desktop Nav */}
        <ul className="sm:flex hidden gap-12 text-2xl">
          <li>
            <NavLink to="/" className="hover:text-blue-600">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="hover:text-blue-600">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="hover:text-blue-600">
              Contact
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <ul className="sm:hidden flex flex-col mt-4 gap-4 text-xl bg-gray-100 p-4 rounded shadow">
          <li>
            <NavLink
              to="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-600"
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-600"
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-600"
            >
              Contact
            </NavLink>
          </li>
        </ul>
      )}
    </div>
  );
}

export default Header;
