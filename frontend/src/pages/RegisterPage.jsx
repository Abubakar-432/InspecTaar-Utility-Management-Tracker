import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UTILITY_PROVIDERS } from '../utils/constants';
import logo from '../assets/logo-blue.png';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    utilityProvider: 'IESCO',
    householdSize: 1,
  });

  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] =
    useState([]);

  const [submitting, setSubmitting] =
    useState(false);

  const handleChange =
    (field) => (e) => {
      const value =
        field === 'householdSize'
          ? parseInt(
              e.target.value,
              10
            ) || 1
          : e.target.value;

      setForm({
        ...form,
        [field]: value,
      });
    };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setFieldErrors([]);
    setSubmitting(true);

    try {
      const payload = {
        ...form,
      };

      if (!payload.phone)
        delete payload.phone;

      await register(payload);

      navigate('/dashboard');
    } catch (err) {
      const data =
        err.response?.data;

      setError(
        data?.message ||
          'Registration failed. Please try again.'
      );

      if (
        Array.isArray(data?.errors)
      ) {
        setFieldErrors(
          data.errors
        );
      }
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
            Create Account
          </h2>

          <p className="text-sm text-muted mb-6 text-center">
            Start tracking your utility expenses today
          </p>

          {error && (
            <div className="bg-danger/10 border border-danger/40 text-danger px-4 py-2 rounded mb-4 text-sm">
              <div>{error}</div>

              {fieldErrors.length >
                0 && (
                <ul className="mt-2 list-disc list-inside text-xs">
                  {fieldErrors.map(
                    (
                      err,
                      idx
                    ) => (
                      <li
                        key={idx}
                      >
                        {err}
                      </li>
                    )
                  )}
                </ul>
              )}
            </div>
          )}

          <form
            onSubmit={
              handleSubmit
            }
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-ink mb-1"
              >
                Full Name
              </label>

              <input
                id="name"
                type="text"
                required
                className="w-full px-3 py-2 border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-brand-sky"
                value={form.name}
                onChange={handleChange(
                  'name'
                )}
              />
            </div>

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
                className="w-full px-3 py-2 border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-brand-sky"
                value={form.email}
                onChange={handleChange(
                  'email'
                )}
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
                className="w-full px-3 py-2 border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-brand-sky"
                value={
                  form.password
                }
                onChange={handleChange(
                  'password'
                )}
              />

              <p className="mt-1 text-xs text-muted">
                Minimum 8
                characters, with
                one uppercase
                letter and one
                number
              </p>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-ink mb-1"
              >
                Phone{' '}
                <span className="text-muted">
                  (optional)
                </span>
              </label>

              <input
                id="phone"
                type="tel"
                placeholder="03001234567"
                className="w-full px-3 py-2 border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-brand-sky"
                value={form.phone}
                onChange={handleChange(
                  'phone'
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="utilityProvider"
                  className="block text-sm font-medium text-ink mb-1"
                >
                  Electricity
                  Provider
                </label>

                <select
                  id="utilityProvider"
                  className="w-full px-3 py-2 border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-brand-sky bg-surface"
                  value={
                    form.utilityProvider
                  }
                  onChange={handleChange(
                    'utilityProvider'
                  )}
                >
                  {UTILITY_PROVIDERS.map(
                    (p) => (
                      <option
                        key={p}
                        value={p}
                      >
                        {p}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label
                  htmlFor="householdSize"
                  className="block text-sm font-medium text-ink mb-1"
                >
                  Household
                  Size
                </label>

                <input
                  id="householdSize"
                  type="number"
                  min="1"
                  max="50"
                  className="w-full px-3 py-2 border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-brand-sky"
                  value={
                    form.householdSize
                  }
                  onChange={handleChange(
                    'householdSize'
                  )}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={
                submitting
              }
              className="w-full py-2.5 bg-brand-blue text-surface rounded-md font-medium hover:bg-brand-navy disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {submitting
                ? 'Creating account...'
                : 'Create account'}
            </button>
          </form>

          <p className="text-sm text-muted mt-6 text-center">
            Already have an
            account?{' '}
            <Link
              to="/login"
              className="text-brand-blue hover:underline font-medium"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;