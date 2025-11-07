import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BNSLogo from '../assets/BNS.svg';
import { useTheme } from '../theme/ThemeProvider';

export default function NavBar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isActive = (path: string) => location.pathname === path;

  // Close menu when route changes
  React.useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <nav className="container-px sticky top-0 z-40 w-full border-b border-gray-100 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-gray-800 dark:bg-gray-900/80 supports-[backdrop-filter]:dark:bg-gray-900/60">
      <div className="mx-auto max-w-6xl py-3">
        {/* Top row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-6">
            <Link to="/" className="flex items-center gap-2">
              <img src={BNSLogo} alt="BNS logo" className="h-7 w-auto" />
              <span className="text-base font-semibold text-brand-800 dark:text-brand-300">BNS-PLM</span>
            </Link>
            {/* Desktop links */}
            <div className="hidden items-center gap-4 sm:flex">
              <Link
                to="/"
                className={`text-sm ${isActive('/') ? 'text-brand-700 dark:text-brand-300 font-medium' : 'text-gray-600 hover:text-brand-700 dark:text-gray-300 dark:hover:text-white'}`}
              >
                Home
              </Link>
              <Link
                to="/workflow"
                className={`text-sm ${isActive('/workflow') ? 'text-brand-700 dark:text-brand-300 font-medium' : 'text-gray-600 hover:text-brand-700 dark:text-gray-300 dark:hover:text-white'}`}
              >
                Workflow
              </Link>
              <Link
                to="/search"
                className={`text-sm ${isActive('/search') ? 'text-brand-700 dark:text-brand-300 font-medium' : 'text-gray-600 hover:text-brand-700 dark:text-gray-300 dark:hover:text-white'}`}
              >
                Search
              </Link>
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {theme === 'dark' ? (
                // Sun icon
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364-1.414-1.414M7.05 7.05 5.636 5.636m12.728 0-1.414 1.414M7.05 16.95l-1.414 1.414" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              ) : (
                // Moon icon
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
            <Link
              to="/login"
              className={`hidden text-sm sm:inline ${isActive('/login') ? 'text-brand-700 dark:text-brand-300 font-medium' : 'text-gray-600 hover:text-brand-700 dark:text-gray-300 dark:hover:text-white'}`}
            >
              Login
            </Link>
            {/* Mobile menu button */}
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700 sm:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <div
          id="mobile-menu"
          className={`${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'} sm:hidden grid overflow-hidden transition-all duration-300`}
        >
          <div className="min-h-0">
            <div className="mt-3 rounded-lg border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="flex flex-col gap-2">
                <Link
                  to="/"
                  className={`rounded-md px-3 py-2 text-sm ${isActive('/') ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-200' : 'text-gray-700 hover:bg-gray-50 dark:text-gray-100 dark:hover:bg-gray-700'}`}
                >
                  Home
                </Link>
                <Link
                  to="/workflow"
                  className={`rounded-md px-3 py-2 text-sm ${isActive('/workflow') ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-200' : 'text-gray-700 hover:bg-gray-50 dark:text-gray-100 dark:hover:bg-gray-700'}`}
                >
                  Workflow
                </Link>
                <Link
                  to="/search"
                  className={`rounded-md px-3 py-2 text-sm ${isActive('/search') ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-200' : 'text-gray-700 hover:bg-gray-50 dark:text-gray-100 dark:hover:bg-gray-700'}`}
                >
                  Search
                </Link>
                <Link
                  to="/login"
                  className={`rounded-md px-3 py-2 text-sm ${isActive('/login') ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-200' : 'text-gray-700 hover:bg-gray-50 dark:text-gray-100 dark:hover:bg-gray-700'}`}
                >
                  Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
