import { navLinks } from "../data/navLinks";
import { useState } from "react";
function NavBar() {
  return (
    <header className="bg-yellow sticky top-0 z-40 border-b dark:border-gray-500 dark:bg-gray-900">
      <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <a href="#home" className="font-bold">
          Jasper Makinano
        </a>

        <ul className="hidden gap-6 md:flex">
          {navLinks.map(({ id, label, href }) => (
            <li key={id}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
