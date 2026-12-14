import { useState } from "react";
import { navLinks } from "../data/navLinks";

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-white dark:border-gray-700 dark:bg-orange-900">
      <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <a href="#home" className="text-2xl font-bold dark:text-amber-400">
          Jasper Makinano
        </a>

        {/* desktop linj */}
        <ul className="hidden gap-6 md:flex">
          {navLinks.map(({ id, label, href }) => (
            <li key={id}>
              <a href={href} className="dark:text-amber-400">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="border px-3 py-1"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="border px-3 py-1 md:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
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
