export const getPosterUrl = (path, size = 'w500') => {
  if (!path) {
    return 'https://placehold.co/500x750/1e293b/94a3b8?text=No+Poster';
  }
  if (path.startsWith('http')) return path;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export const getBackdropUrl = (path, size = 'w1280') => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export const getProfileUrl = (path, size = 'w185') => {
  if (!path) {
    return 'https://placehold.co/185x278/1e293b/94a3b8?text=No+Photo';
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
};
