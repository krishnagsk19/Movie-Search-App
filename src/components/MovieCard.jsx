import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import { getPosterUrl } from '../utils/imageHelper';
import { useFavorites } from '../context/FavoritesContext';

export default function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const liked = isFavorite(movie.id);

  const releaseYear = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'NR';

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group relative bg-slate-800/60 border border-slate-700/60 rounded-xl overflow-hidden shadow-md hover:shadow-amber-500/10 hover:border-slate-600 transition-all duration-300 flex flex-col"
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] bg-slate-800 overflow-hidden">
        <img
          src={getPosterUrl(movie.poster_path)}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Favorite Heart Button */}
        <button
          type="button"
          aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(movie);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full bg-slate-900/75 backdrop-blur-sm transition-colors cursor-pointer ${
            liked
              ? 'text-rose-500 hover:bg-slate-900'
              : 'text-slate-300 hover:text-rose-500 hover:bg-slate-900'
          }`}
        >
          <Heart className={`w-4 h-4 ${liked ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Rating Badge */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1 px-2 py-1 rounded-md bg-slate-900/85 backdrop-blur-sm text-xs font-semibold text-amber-400">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{rating}</span>
        </div>
      </div>

      {/* Movie Info */}
      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <h2
          className="font-semibold text-sm sm:text-base text-slate-100 line-clamp-1 group-hover:text-amber-400 transition-colors"
          title={movie.title}
        >
          {movie.title}
        </h2>
        <p className="text-xs text-slate-400 mt-1">{releaseYear}</p>
      </div>
    </Link>
  );
}
