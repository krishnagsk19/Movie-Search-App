import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Calendar, Heart } from 'lucide-react';
import { getMovieDetails } from '../services/api';
import { getPosterUrl, getBackdropUrl, getProfileUrl } from '../utils/imageHelper';
import { useFavorites } from '../context/FavoritesContext';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetails() {
      setIsLoading(true);
      setError(null);

      try {
        const data = await getMovieDetails(id, controller.signal);
        setMovie(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load movie details.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadDetails();

    return () => controller.abort();
  }, [id, retryCount]);

  if (isLoading) return <Loader message="Loading movie details..." />;
  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => setRetryCount((prev) => prev + 1)}
      />
    );
  }
  if (!movie) return null;

  const backdropUrl = getBackdropUrl(movie.backdrop_path);
  const formattedRuntime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : 'N/A';
  const topCast = movie.credits?.cast?.slice(0, 8) || [];

  return (
    <article className="space-y-8">
      {/* Back Navigation */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      {/* Hero Banner Card */}
      <div className="relative rounded-2xl overflow-hidden bg-slate-800/70 border border-slate-700/60">
        {backdropUrl && (
          <div className="absolute inset-0">
            <img
              src={backdropUrl}
              alt=""
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
          </div>
        )}

        <div className="relative p-6 sm:p-8 flex flex-col md:flex-row gap-6 sm:gap-8">
          {/* Poster */}
          <img
            src={getPosterUrl(movie.poster_path)}
            alt={movie.title}
            className="w-48 sm:w-60 mx-auto md:mx-0 aspect-[2/3] object-cover rounded-xl shadow-xl border border-slate-700/80 shrink-0"
          />

          {/* Metadata & Overview */}
          <div className="flex-1 flex flex-col justify-between space-y-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="text-amber-400/90 italic text-sm mt-1">
                  "{movie.tagline}"
                </p>
              )}

              {/* Quick Stats Row */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300 mt-4">
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  {movie.vote_average ? movie.vote_average.toFixed(1) : 'NR'} / 10
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {formattedRuntime}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  {movie.release_date || 'Release date TBA'}
                </span>
              </div>

              {/* Genres */}
              {movie.genres?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 border border-slate-700 text-slate-200"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Overview */}
              <div className="mt-6">
                <h2 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-2">
                  Overview
                </h2>
                <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                  {movie.overview || 'No overview available for this movie.'}
                </p>
              </div>
            </div>

            {/* Favorite Action Button (Wired in Stage 7) */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => toggleFavorite(movie)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                  isFavorite(movie.id)
                    ? 'bg-rose-500/15 border-rose-500/50 text-rose-400 hover:bg-rose-500/25'
                    : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-white'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${isFavorite(movie.id) ? 'fill-rose-500 text-rose-500' : ''}`}
                />
                <span>
                  {isFavorite(movie.id) ? 'Saved in Favorites' : 'Add to Favorites'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Top Cast Section */}
      {topCast.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-4">Top Cast</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {topCast.map((actor) => (
              <div
                key={actor.credit_id || actor.id}
                className="bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden text-center"
              >
                <img
                  src={getProfileUrl(actor.profile_path)}
                  alt={actor.name}
                  loading="lazy"
                  className="w-full aspect-[2/3] object-cover bg-slate-800"
                />
                <div className="p-2.5">
                  <p className="text-xs font-semibold text-slate-100 line-clamp-1">
                    {actor.name}
                  </p>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                    {actor.character}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
