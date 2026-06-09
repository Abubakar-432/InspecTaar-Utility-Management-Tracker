import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo-blue.png';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from =
    location.state?.from?.pathname ||
    '/dashboard';

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] =
    useState('');

  const [submitting, setSubmitting] =
    useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSubmitting(true);

    try {
      await login(form);

      navigate(from, {
        replace: true,
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Login failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link
            to="/"
            className="flex flex-col items-center"
          >
            <img
              src={logo}
              alt="Inspec-Taar"
              className="h-24 w-auto mb-4"
            />

            <h1 className="text-3xl font-bold text-brand-navy">
              Inspec-Taar
            </h1>

            <p className="text-sm text-muted mt-1">
              Utility Management Platform
            </p>
          </Link>
        </div>

        <div className="bg-surface border border-line rounded-lg shadow-card p-8">
          <h2 className="text-2xl font-semibold mb-1 text-center">
            Welcome Back
          </h2>

          <p className="text-sm text-muted mb-6 text-center">
            Sign in to continue managing your utilities
          </p>

          {error && (
            <div className="bg-danger/10 border border-danger/40 text-danger px-4 py-2 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-ink mb-1"
              >
                Email
              </label>

              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                className="w-full px-3 py-2 border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-brand-sky focus:border-brand-sky"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email:
                      e.target.value,
                  })
                }
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-ink mb-1"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                className="w-full px-3 py-2 border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-brand-sky focus:border-brand-sky"
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password:
                      e.target.value,
                  })
                }
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-brand-blue text-surface rounded-md font-medium hover:bg-brand-navy disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {submitting
                ? 'Logging in...'
                : 'Log in'}
            </button>
          </form>

          <p className="text-sm text-muted mt-6 text-center">
            New to Inspec-Taar?{' '}
            <Link
              to="/register"
              className="text-brand-blue hover:underline font-medium"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;