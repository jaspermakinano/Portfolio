import { useState } from "react";
import { navLinks } from "../data/navLinks";
import { profileData } from "../data/portfolioData.jsx";

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="top-0 z-40 border-b bg-white dark:border-mist-900 dark:bg-orange-950">
      <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <a href="#home" className="text-2xl font-bold dark:text-amber-400">
          <span className="text-amber-600 dark:text-amber-400">
            {profileData.name.split(" ")[0]}{" "}
          </span>
          <span className="text-black dark:text-white">
            {profileData.name.split(" ")[1]}
          </span>
        </a>

        {/* desktop linj */}
        <ul className="hidden gap-6 md:flex">
          {navLinks.map(({ id, label, href }) => (
            <li key={id} className="items-center">
              <a
                href={href}
                className="hover:text-amber-600 dark:text-amber-400 dark:hover:text-amber-300"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={onToggleTheme} className="rounded-fill px-3 py-1">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="px-3 py-1 md:hidden dark:text-amber-400"
            aria-expanded={menuOpen}
          >
            Menu
          </button>
        </div>
      </nav>

      {/* mobile links */}
      {menuOpen && (
        <ul className="flex flex-col gap-3 p-4 md:hidden dark:border-gray-700 dark:bg-amber-400/70">
          {navLinks.map(({ id, label, href }) => (
            <li key={id} className="dark:border-orange-900">
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className="border-b-2 dark:text-orange-900"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
export default Navbar;
