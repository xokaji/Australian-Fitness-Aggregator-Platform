import { useAuth } from '../context/AuthContext';

/**
 * Placeholder - Module 7 (User Dashboard) replaces this with membership
 * status, visit history, upcoming classes, and favourite gym. For now it
 * just proves the auth + protected-route pipeline works end to end.
 */
export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-semibold mb-2">Welcome, {user?.name}</h1>
      <p className="text-ink-700/60 dark:text-sand-100/60">
        Role: <span className="font-mono">{user?.role}</span>
      </p>
      <div className="mt-8 p-6 rounded-xl border border-dashed border-ink-700/20 dark:border-sand-100/20">
        <p className="text-sm text-ink-700/60 dark:text-sand-100/60">
          This dashboard fills out in Module 7 — membership status, visit history,
          upcoming classes, and your favourite gym will live here.
        </p>
      </div>
    </div>
  );
}
