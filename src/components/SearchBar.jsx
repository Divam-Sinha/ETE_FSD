function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="w-full">
      <label
        htmlFor="event-search"
        className="block text-sm font-medium text-slate-700 mb-2"
      >
        Search Events
      </label>

      <div className="relative">
        <input
          id="event-search"
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by event name, category, venue..."
          className="w-full px-4 py-3 pl-11 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />

        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"
          />
        </svg>
      </div>
    </div>
  )
}

export default SearchBar