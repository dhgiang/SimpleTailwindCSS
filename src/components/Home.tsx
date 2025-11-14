import React, { useEffect, useState } from 'react';
import scotiaLogo from '../assets/Scotia_brand.svg';
import { useToast } from './toast/ToastProvider';
import { useTheme } from '../theme/ThemeProvider';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const toast = useToast();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-white text-gray-900 dark:from-gray-900 dark:to-black dark:text-gray-100">
      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="fixed right-4 top-4 inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white/80 px-3 py-2 text-sm font-medium text-gray-700 backdrop-blur transition-colors hover:bg-white dark:border-gray-700 dark:bg-gray-900/70 dark:text-gray-100 dark:hover:bg-gray-900"
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? (
          // Sun icon
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 15a5 5 0 100-10 5 5 0 000 10zm0 3a1 1 0 011 1v0a1 1 0 11-2 0v0a1 1 0 011-1zm0-16a1 1 0 011-1v0a1 1 0 110 2v0a1 1 0 01-1-1zM3.22 4.22a1 1 0 011.415 0v0a1 1 0 11-1.415 1.415v0a1 1 0 010-1.415zM15.364 15.364a1 1 0 011.415 0v0a1 1 0 11-1.415 1.415v0a1 1 0 010-1.415zM1 10a1 1 0 011-1h0a1 1 0 110 2h0a1 1 0 01-1-1zm16 0a1 1 0 011-1h0a1 1 0 110 2h0a1 1 0 01-1-1zM3.22 15.78a1 1 0 010-1.415v0a1 1 0 111.415 1.415v0A1 1 0 013.22 15.78zM15.364 4.636a1 1 0 010-1.415v0a1 1 0 111.415 1.415v0a1 1 0 01-1.415 0z" />
          </svg>
        ) : (
          // Moon icon
          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M17.293 13.293A8 8 0 116.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
        <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
      </button>
      {/* Splash Screen */}
      {showSplash && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-950">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-brand-100 shadow-inner animate-splashPop dark:bg-gray-800">
              <img src={scotiaLogo} alt="Scotiabank logo" className="h-12 w-auto" />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-brand-800">BNS-PLM</h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Loading...</p>
          </div>
        </div>
      )}


      {/* Hero */}
      <main className="container-px">
        <section className="mx-auto flex max-w-6xl flex-col items-center gap-6 py-16 text-center sm:py-24">
          <div className={`transition-all duration-700 ${showSplash ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <img src={scotiaLogo} alt="Scotiabank logo" className="mx-auto mb-4 h-16 w-auto sm:h-20" />
            <h1 className="bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
              Welcome to BNS-PLM
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
              Streamline your Product Lifecycle Management with a modern, fast, and flexible platform.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <a href="#get-started" className="rounded-lg bg-brand-600 px-5 py-3 text-white shadow hover:bg-brand-700">
                Get Started
              </a>
              <a href="#learn-more" className="rounded-lg px-5 py-3 text-brand-700 hover:text-brand-800">
                Learn More
              </a>
              <button
                onClick={() => toast.success({ title: 'Success', description: 'This is a Tailwind toast!' })}
                className="rounded-lg border border-gray-200 px-5 py-3 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                Show toast
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="container-px">
        <div className="mx-auto max-w-6xl border-t border-gray-100 py-6 text-center text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
          © {new Date().getFullYear()} BNS-PLM. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
