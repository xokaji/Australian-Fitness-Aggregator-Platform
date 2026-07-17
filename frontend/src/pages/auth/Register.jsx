import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    setSubmitting(true);
    try {
      await register(form);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6 py-12">
      <div className="auth-card">
        <h1 className="text-3xl font-semibold mb-1">Create your account</h1>
        <p className="text-ink-700/60 dark:text-sand-100/60 text-sm mb-6">
          Find gyms, book classes, and track your visits across Australia.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1.5">Full name</label>
            <input
              id="name" name="name" type="text" required autoComplete="name"
              value={form.name} onChange={handleChange}
              className="input-field" placeholder="Jordan Smith"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
            <input
              id="email" name="email" type="email" required autoComplete="email"
              value={form.email} onChange={handleChange}
              className="input-field" placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1.5">Password</label>
            <input
              id="password" name="password" type="password" required autoComplete="new-password"
              value={form.password} onChange={handleChange}
              className="input-field" placeholder="At least 8 characters"
            />
          </div>

          <fieldset>
            <legend className="block text-sm font-medium mb-1.5">I'm signing up as</legend>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'user', label: 'A member' },
                { value: 'gym_owner', label: 'A gym owner' },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-center justify-center text-sm font-medium py-2.5 rounded-lg border cursor-pointer transition-colors ${
                    form.role === opt.value
                      ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-200'
                      : 'border-ink-700/15 dark:border-sand-100/15 hover:border-brand-300'
                  }`}
                >
                  <input
                    type="radio" name="role" value={opt.value}
                    checked={form.role === opt.value} onChange={handleChange}
                    className="sr-only"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </fieldset>

          <button type="submit" disabled={submitting} className="btn-primary w-full mt-2">
            {submitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-sm text-center mt-6 text-ink-700/60 dark:text-sand-100/60">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-500 hover:text-brand-600 font-medium">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
