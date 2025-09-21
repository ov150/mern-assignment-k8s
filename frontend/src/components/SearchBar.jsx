import React, { useEffect, useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(query); // call parent whenever input changes after 300ms
    }, 300);

    return () => clearTimeout(handler); // cleanup on new input
  }, [query, onSearch]);


  function handleSubmit(e) {
    e.preventDefault();
    onSearch(query); // manual search when button clicked
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md mx-auto space-x-2 mb-4">
      <input
        type="text"
        placeholder="Search courses..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 px-4 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 rounded-r-md"
      >
        Search
      </button>
    </form>

  );
}
