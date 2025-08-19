import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const links = [
  { name: "Home", path: "/" },
  { name: "Create Resume", path: "/builder" },
  { name: "Help", path: "/help" },
];

const navLinkBase =
  "px-5 py-3 text-lg font-semibold transition-colors duration-300 relative";
const navLinkClasses = ({ isActive }) =>
  [
    navLinkBase,
    isActive
      ? "text-blue-600 after:w-full"
      : "text-gray-700 hover:text-blue-600 after:w-0 hover:after:w-full",
  ].join(" ");

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <nav className="w-full px-6 lg:px-12">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/ResuMate.png"
              alt="ResuMate logo"
              className="h-36 w-36"
            />
            <span className="sr-only">ResuMate</span>
          </Link>

          {/* Menu button (mobile) */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 z-50"
          >
            {open ? (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>

          {/* Links */}
          <div
            className={`
              ${open ? "flex" : "hidden"}
              md:flex flex-col md:flex-row
              absolute md:static top-20 left-0
              w-full md:w-auto
              bg-white md:bg-transparent
              items-center gap-4 md:gap-8
              p-4 md:p-0
              border-t md:border-0
              shadow-md md:shadow-none
              transition-all duration-300
            `}
          >
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `relative px-5 py-3 text-lg font-semibold transition-colors duration-300 ${
                    isActive
                      ? "text-blue-600"
                      : "text-gray-700 hover:text-blue-600"
                  } after:absolute after:left-0 after:-bottom-1 after:h-1 after:bg-blue-500 after:rounded-full after:transition-all after:duration-300 after:w-0 ${
                    isActive ? "after:w-full" : "hover:after:w-full"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
