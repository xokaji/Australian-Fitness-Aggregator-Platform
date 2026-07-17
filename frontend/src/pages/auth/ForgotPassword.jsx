import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/auth/forgot-password', { email });
      // Backend always returns a generic success response here (even if the
      // email isn't registered) so this can't be used to enumerate accounts.
      setSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong - try again');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6 py-12">
      <div className="auth-card">
        {sent ? (
          <>
            <h1 className="text-3xl font-semibold mb-2">Check your inbox</h1>
            <p className="text-ink-700/70 dark:text-sand-100/70 text-sm">
              If an account exists for <span className="font-medium">{email}</span>, we've sent a
              link to reset your password. It expires in 15 minutes.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-semibold mb-1">Reset your password</h1>
            <p className="text-ink-700/60 dark:text-sand-100/60 text-sm mb-6">
              Enter your email and we'll send you a reset link.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  id="email" type="email" required autoComplete="email"
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  className="input-field" placeholder="you@example.com"
                />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full mt-2">
                {submitting ? 'Sending...' : 'Send reset link'}
              </button>
            </form>
          </>
        )}

        <p className="text-sm text-center mt-6 text-ink-700/60 dark:text-sand-100/60">
          <Link to="/login" className="text-brand-500 hover:text-brand-600 font-medium">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
