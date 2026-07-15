import React, { useState } from "react";
import { Link } from "react-router-dom";
import Products from "../../Data/Homeprodacts";
import { LuStar } from "react-icons/lu";

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <div className="fixed top-0 left-0 w-full bg-white z-50 flex items-center justify-between px-12 py-5 shadow-sm">
        {/* Logo */}
        <span className="flex gap-9">
          <img
            className="w-[100px] h-auto"
            src="https://framerusercontent.com/images/uqOqjhGMi4m1U97lTIFNIw6rBaU.svg?width=126&height=41"
            alt="Logo"
          />
          <nav className="hidden lg:flex gap-8">
            <Link to="/" className="hover:underline underline-offset-8">
              Home
            </Link>
            <Link to="/about" className="hover:underline underline-offset-8">
              About us
            </Link>
            <Link
              to="/properties"
              className="hover:underline underline-offset-8"
            >
              Properties
            </Link>
            <Link to="/agents" className="hover:underline underline-offset-8">
              Agents
            </Link>
            <Link to="/blog" className="hover:underline underline-offset-8">
              Blog
            </Link>
          </nav>
        </span>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex gap-3">
          <Link to="/contact">
            <button className="bg-black text-white px-4 py-2 rounded-full">
              Contact us
            </button>
          </Link>

          <Link to="/submit-property">
            <button className="border border-black px-5 py-2 rounded-full">
              Submit property
            </button>
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="lg:hidden text-3xl"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-20 left-0 w-full bg-white shadow-lg lg:hidden z-40">
          <nav className="flex flex-col items-start gap-5 p-6">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              About us
            </Link>
            <Link to="/properties" onClick={() => setMenuOpen(false)}>
              Properties
            </Link>
            <Link to="/agents" onClick={() => setMenuOpen(false)}>
              Agents
            </Link>
            <Link to="/blog" onClick={() => setMenuOpen(false)}>
              Blog
            </Link>

            <div className="flex gap-3">
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                <button className="bg-black text-white px-6 py-2 rounded-full">
                  Contact us
                </button>
              </Link>

              <Link to="/submit-property" onClick={() => setMenuOpen(false)}>
                <button className="border border-black px-6 py-2 rounded-full">
                  Submit property
                </button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

export default Nav;
