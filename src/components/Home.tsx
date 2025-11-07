import React, { useEffect, useState } from 'react';
import scotiaLogo from '../assets/Scotia_brand.svg';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-white text-gray-900">
      {/* Splash Screen */}
      {showSplash && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-brand-100 shadow-inner animate-splashPop">
              <img src={scotiaLogo} alt="Scotiabank logo" className="h-12 w-auto" />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-brand-800">BNS-PLM</h1>
            <p className="mt-1 text-sm text-gray-500">Loading...</p>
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
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="container-px">
        <div className="mx-auto max-w-6xl border-t border-gray-100 py-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} BNS-PLM. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
