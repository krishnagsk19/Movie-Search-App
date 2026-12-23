import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import MovieList from '../components/MovieList';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          Your Favorites {favorites.length > 0 && `(${favorites.length})`}
        </h1>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-16 bg-slate-800/40 border border-slate-800 rounded-2xl">
          <Heart className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-lg font-medium text-slate-200">No favorite movies yet</p>
          <p className="text-sm text-slate-400 mt-1 mb-6">
            Click the heart icon on any movie to save it here.
          </p>
          <Link
            to="/"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
          >
            Browse Movies
          </Link>
        </div>
      ) : (
        <MovieList movies={favorites} />
      )}
    </section>
  );
}
