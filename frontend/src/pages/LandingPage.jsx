import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-canvas">
      {/* ----- Top bar ----- */}
      <header className="bg-surface border-b border-line">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-brand-navy">
            Inspec-Taar
          </Link>
          <nav className="flex gap-2">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="px-4 py-2 bg-brand-blue text-surface rounded-md font-medium hover:bg-brand-navy transition-colors"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-brand-blue rounded-md font-medium hover:bg-brand-pale transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-brand-blue text-surface rounded-md font-medium hover:bg-brand-navy transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* ----- Hero ----- */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold text-brand-navy mb-4">
          Stop Fearing Your Utility Bill
        </h1>
        <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">
          Pakistan's household utility budget tracker. Monitor electricity, water, gas,
          and internet spending — get warned before you cross a budget threshold.
        </p>
        <Link
          to="/register"
          className="inline-block px-8 py-3 bg-brand-blue text-surface rounded-md font-semibold hover:bg-brand-navy transition-colors"
        >
          Start Tracking for Free
        </Link>
      </section>

      {/* ----- How it works ----- */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-semibold text-center mb-10">How it works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: 1, title: 'Set Your Budget',    desc: 'Choose monthly limits for electricity, water, gas, and internet.' },
            { n: 2, title: 'Log Your Expenses',  desc: 'Record each utility bill as you receive it. Optionally note meter readings.' },
            { n: 3, title: 'Avoid Bill Shock',   desc: 'Get color-coded warnings as your spending approaches your monthly limit.' },
          ].map((step) => (
            <div key={step.n} className="bg-surface border border-line rounded-lg p-6 text-center shadow-card">
              <div className="w-12 h-12 bg-brand-pale text-brand-blue rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">
                {step.n}
              </div>
              <h3 className="font-semibold mb-2 text-ink">{step.title}</h3>
              <p className="text-sm text-muted">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;