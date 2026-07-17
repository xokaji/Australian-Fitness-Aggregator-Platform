import { Link, useNavigate } from 'react-router-dom';
import { Dumbbell, Moon, Sun, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDarkMode } from '../hooks/useDarkMode';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isDark, toggleDark] = useDarkMode();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="border-b border-ink-700/10 dark:border-sand-100/10 bg-sand-50/90 dark:bg-ink-900/90 backdrop-blur sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-2xl font-semibold text-brand-500 dark:text-brand-300">
          <Dumbbell size={22} strokeWidth={2.5} />
          FitFinder <span className="text-coral-500">AU</span>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="p-2 rounded-lg hover:bg-ink-700/5 dark:hover:bg-sand-100/10 transition-colors"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium hidden sm:block">Hi, {user.name.split(' ')[0]}</span>
              <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-ink-700/5 dark:hover:bg-sand-100/10 transition-colors" aria-label="Log out">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="px-4 py-2 text-sm font-medium hover:text-brand-500 transition-colors">
                Log in
              </Link>
              <Link to="/register" className="btn-primary text-sm py-2">
                Sign up
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
