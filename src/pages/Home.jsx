import MovieList from '../components/MovieList';

const SAMPLE_MOVIES = [
  {
    id: 1,
    title: 'Inception',
    poster_path: 'https://placehold.co/500x750/1e293b/f59e0b?text=Inception',
    release_date: '2010-07-16',
    vote_average: 8.4,
  },
  {
    id: 2,
    title: 'Interstellar',
    poster_path: 'https://placehold.co/500x750/1e293b/38bdf8?text=Interstellar',
    release_date: '2014-11-07',
    vote_average: 8.7,
  },
  {
    id: 3,
    title: 'The Dark Knight',
    poster_path: 'https://placehold.co/500x750/1e293b/a855f7?text=Dark+Knight',
    release_date: '2008-07-18',
    vote_average: 8.5,
  },
  {
    id: 4,
    title: 'Dune: Part Two',
    poster_path: 'https://placehold.co/500x750/1e293b/fb923c?text=Dune+Part+Two',
    release_date: '2024-02-27',
    vote_average: 8.3,
  },
  {
    id: 5,
    title: 'Missing Poster Test',
    poster_path: null,
    release_date: '2025-01-10',
    vote_average: 7.1,
  },
];

export default function Home() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-6">Popular Movies</h1>
      <MovieList movies={SAMPLE_MOVIES} />
    </section>
  );
}