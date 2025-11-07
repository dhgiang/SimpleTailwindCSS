import React, { useState } from 'react';

export default function Search() {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<string[]>([]);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: simulate results
    if (q.trim()) {
      setResults([
        `Result for "${q}" #1`,
        `Result for "${q}" #2`,
        `Result for "${q}" #3`,
      ]);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="container-px mx-auto max-w-6xl py-12">
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-800">Search</h1>
        <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={onSearch}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
          <button type="submit" className="w-full rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 sm:w-auto">
            Search
          </button>
        </form>
        {results.length > 0 && (
          <ul className="mt-4 list-disc space-y-1 break-words pl-5 text-sm text-gray-700">
            {results.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
