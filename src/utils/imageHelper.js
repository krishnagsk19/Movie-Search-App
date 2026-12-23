export const getPosterUrl = (path, size = 'w500') => {
  if (!path) {
    return 'https://placehold.co/500x750/1e293b/94a3b8?text=No+Poster';
  }
  // Allows full placeholder URLs during Stage 2 static testing
  if (path.startsWith('http')) return path;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};