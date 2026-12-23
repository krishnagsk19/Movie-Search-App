import { useState, useEffect } from 'react';
import { getCuratedMovies, searchMovies } from '../services/api';
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';

const CATEGORIES = [
  { id: 'mix', label: 'Featured Mix' },
  { id: 'tamil', label: 'Tamil' },
  { id: 'south', label: 'South Indian' },
  { id: 'pan-indian', label: 'Pan-Indian' },
  { id: 'international', label: 'International' },
];

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [category, setCategory] = useState('mix');
  const [inputValue, setInputValue] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      try {
        const data = submittedQuery
          ? await searchMovies(submittedQuery, 1, controller.signal)
          : await getCuratedMovies(category, 1, controller.signal);

        setMovies(data.results || []);
        setHasFetched(true);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Failed to fetch movies:', error);
        }
      }
    }

    loadMovies();

    return () => controller.abort();
  }, [submittedQuery, category]);

  const handleSearch = () => {
    setSubmittedQuery(inputValue.trim());
  };

  const handleClear = () => {
    setInputValue('');
    setSubmittedQuery('');
  };

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.id === category)?.label || 'Popular Movies';

  return (
    <section>
      <SearchBar
        query={inputValue}
        onQueryChange={setInputValue}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {/* Category Filter Pills (shown when not actively viewing search results) */}
      {!submittedQuery && (
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                category === cat.id
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <h1 className="text-2xl font-bold mb-6">
        {submittedQuery
          ? `Results for "${submittedQuery}"`
          : `${activeCategoryLabel} Movies`}
      </h1>

      {hasFetched && movies.length === 0 ? (
        <div className="text-center py-16 bg-slate-800/40 border border-slate-800 rounded-2xl">
          <p className="text-lg font-medium text-slate-200">
            No movies found matching "{submittedQuery}"
          </p>
          <p className="text-sm text-slate-400 mt-1">
            Check the spelling or try searching for another title.
          </p>
        </div>
      ) : (
        <MovieList movies={movies} />
      )}
    </section>
  );
}
