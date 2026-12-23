import { Link, NavLink } from 'react-router-dom';
import { Film, Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

export default function Navbar() {
  const { favorites } = useFavorites();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-amber-500 text-slate-950 font-semibold'
        : 'text-slate-300 hover:text-white hover:bg-slate-800'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
          <Film className="w-6 h-6 text-amber-500" />
          <span>CineSearch</span>
        </Link>

        <div className="flex items-center gap-2">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            <Heart className="w-4 h-4" />
            <span>Favorites</span>
            {favorites.length > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 text-xs rounded-full bg-slate-950/25 font-bold">
                {favorites.length}
              </span>
            )}
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
