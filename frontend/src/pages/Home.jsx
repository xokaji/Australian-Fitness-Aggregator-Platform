import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-coral-500 mb-4">
        Module 1 · Authentication — live
      </p>
      <h1 className="text-5xl sm:text-6xl font-semibold leading-tight mb-4">
        Every gym in Australia.
        <br />
        <span className="text-brand-500">One membership search.</span>
      </h1>
      <p className="text-ink-700/60 dark:text-sand-100/60 max-w-xl mx-auto mb-8">
        Search, compare, and check in to gyms across the country. Modules 2–10
        (search, QR check-in, bookings, dashboards) plug in next.
      </p>
      {!user && (
        <div className="flex items-center justify-center gap-3">
          <Link to="/register" className="btn-accent">Get started</Link>
          <Link to="/login" className="btn-primary">Log in</Link>
        </div>
      )}
    </div>
  );
}
