const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

async function fetchFromTMDB(endpoint, params = {}, signal) {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', API_KEY);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      url.searchParams.append(key, value);
    }
  });

  const response = await fetch(url.toString(), { signal });

  if (!response.ok) {
    throw new Error(`TMDB request failed (${response.status})`);
  }

  return response.json();
}

// Curated feed: mostly Tamil, plus South Indian, Pan-Indian, and International
export const getCuratedMovies = async (category = 'mix', page = 1, signal) => {
  if (category === 'tamil') {
    return fetchFromTMDB(
      '/discover/movie',
      {
        with_original_language: 'ta',
        region: 'IN',
        sort_by: 'popularity.desc',
        page,
      },
      signal
    );
  }

  if (category === 'south') {
    return fetchFromTMDB(
      '/discover/movie',
      {
        with_original_language: 'ta|te|ml|kn',
        region: 'IN',
        sort_by: 'popularity.desc',
        page,
      },
      signal
    );
  }

  if (category === 'pan-indian') {
    return fetchFromTMDB(
      '/discover/movie',
      {
        with_original_language: 'ta|te|ml|kn|hi',
        region: 'IN',
        sort_by: 'popularity.desc',
        page,
      },
      signal
    );
  }

  if (category === 'international') {
    return fetchFromTMDB('/movie/popular', { page }, signal);
  }

  // Default 'mix': ~50% Tamil, ~30% South & Pan-Indian, ~20% International
  const [tamilRes, southPanRes, intlRes] = await Promise.all([
    fetchFromTMDB(
      '/discover/movie',
      { with_original_language: 'ta', region: 'IN', sort_by: 'popularity.desc', page },
      signal
    ),
    fetchFromTMDB(
      '/discover/movie',
      { with_original_language: 'te|ml|kn|hi', region: 'IN', sort_by: 'popularity.desc', page },
      signal
    ),
    fetchFromTMDB('/movie/popular', { page }, signal),
  ]);

  const combined = [
    ...(tamilRes.results || []).slice(0, 10),
    ...(southPanRes.results || []).slice(0, 6),
    ...(intlRes.results || []).slice(0, 4),
  ];

  // Remove duplicate movie IDs while preserving order
  const uniqueMovies = Array.from(
    new Map(combined.map((movie) => [movie.id, movie])).values()
  );

  return { results: uniqueMovies };
};

export const searchMovies = (query, page = 1, signal) => {
  return fetchFromTMDB(
    '/search/movie',
    { query, page, include_adult: false, region: 'IN' },
    signal
  );
};

export const getMovieDetails = (movieId, signal) => {
  return fetchFromTMDB(
    `/movie/${movieId}`,
    { append_to_response: 'credits,videos' },
    signal
  );
};
