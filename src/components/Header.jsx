import React, { useState } from "react";
import { navItems } from "../data";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);
  const handleLinkClick = () => setIsOpen(false);

  return (
    <header className="header fixed w-full top-0 left-0 z-30 bg-primary-clr/30 text-white">
      <div className="container flex items-center justify-between py-4">
        {/* Logo */}
        <a href="home" className="text-3xl font-semibold">Mr.John</a>

        {/* Mobile Menu */}
        <nav
          role="navigation"
          className={`lg:hidden absolute top-0 left-0 bg-secondary-clr/70 w-full backdrop-blur-2xl 
          overflow-hidden mt-20 flex items-center justify-center transition-[max-height] duration-500 ease-in-out z-20 
          ${isOpen ? "max-h-[500px]" : "max-h-0"}`}
        >
          <ul className="text-center space-y-6 p-7">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="text-lg py-3 relative after:absolute after:bottom-0 after:left-0 after:bg-white after:w-0 after:h-0.5 after:rounded hover:after:w-full after:transition-[width] duration-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 items-center">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className="text-lg py-3 relative after:absolute after:bottom-0 after:left-0 after:bg-white after:w-0 after:h-0.5 after:rounded hover:after:w-full after:transition-[width] duration-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Menu Button */}
        <button
          onClick={handleToggle}
          aria-expanded={isOpen}
          className="lg:hidden relative h-7 w-8 flex items-center justify-center"
        >
          <span
            className={`bg-white absolute w-7 h-0.5 rounded-2xl transition-all duration-300 ${
              isOpen ? "rotate-45 top-1/2" : "top-[6px]"
            }`}
          ></span>
          <span
            className={`bg-white absolute w-7 h-0.5 rounded-2xl transition-all duration-300 ${
              isOpen ? "-rotate-45 top-1/2" : "top-[14px]"
            }`}
          ></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
