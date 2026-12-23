import { useState, useEffect } from 'react';
import { getCuratedMovies, searchMovies } from '../services/api';
import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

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

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchWarning, setSearchWarning] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      setIsLoading(true);
      setError(null);

      try {
        const data = submittedQuery
          ? await searchMovies(submittedQuery, 1, controller.signal)
          : await getCuratedMovies(category, 1, controller.signal);

        setMovies(data.results || []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to fetch movies.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadMovies();

    return () => controller.abort();
  }, [submittedQuery, category, retryCount]);

  const handleQueryChange = (value) => {
    setInputValue(value);
    if (searchWarning) setSearchWarning('');
  };

  const handleSearch = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setSearchWarning('Please enter a movie title before searching.');
      return;
    }
    setSearchWarning('');
    setSubmittedQuery(trimmed);
  };

  const handleClear = () => {
    setInputValue('');
    setSubmittedQuery('');
    setSearchWarning('');
  };

  const handleCategorySelect = (catId) => {
    setCategory(catId);
    setSearchWarning('');
  };

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.id === category)?.label || 'Popular';

  return (
    <section>
      <SearchBar
        query={inputValue}
        onQueryChange={handleQueryChange}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {/* Empty Search Validation Hint */}
      {searchWarning && (
        <p className="text-amber-400 text-xs sm:text-sm -mt-3 mb-5">
          {searchWarning}
        </p>
      )}

      {/* Category Filter Pills */}
      {!submittedQuery && (
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategorySelect(cat.id)}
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

      {/* Conditional Rendering: Loading -> Error -> Empty -> Results */}
      {isLoading ? (
        <Loader
          message={
            submittedQuery
              ? `Searching for "${submittedQuery}"...`
              : `Loading ${activeCategoryLabel.toLowerCase()} movies...`
          }
        />
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={() => setRetryCount((prev) => prev + 1)}
        />
      ) : movies.length === 0 ? (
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
