import { Search, X } from 'lucide-react';

export default function SearchBar({ query, onQueryChange, onSearch, onClear }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mb-6">
      <div className="flex items-center gap-2.5">
        {/* Input Wrapper */}
        <div className="relative flex-1 flex items-center">
          <Search className="w-5 h-5 text-slate-400 ml-3.5 shrink-0 pointer-events-none" />

          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search movies by title (e.g., Leo, Vikram, Inception)..."
            aria-label="Search movies"
            className="w-full bg-slate-800/90 border border-slate-700 text-slate-100 placeholder-slate-400 rounded-xl pl-3 pr-10 py-3 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
          />

          {query && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear search"
              className="p-1.5 mr-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm px-5 py-3 rounded-xl transition-colors shrink-0 cursor-pointer"
        >
          Search
        </button>
      </div>
    </form>
  );
}
