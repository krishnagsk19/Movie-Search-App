import { useState, useEffect } from 'react';
import { getPopularMovies } from '../services/api';
import MovieList from '../components/MovieList';

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPopularMovies() {
      try {
        const data = await getPopularMovies(1, controller.signal);
        setMovies(data.results || []);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Failed to fetch popular movies:', error);
        }
      }
    }

    loadPopularMovies();

    return () => controller.abort();
  }, []);

  return (
    <section>
      <h1 className="text-2xl font-bold mb-6">Popular Movies</h1>
      <MovieList movies={movies} />
    </section>
  );
}
