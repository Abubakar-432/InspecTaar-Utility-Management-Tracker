import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-6xl font-bold text-brand-navy mb-2">404</div>
        <h1 className="text-2xl font-semibold text-ink mb-2">Page not found</h1>
        <p className="text-muted mb-6">The page you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="inline-block px-6 py-2.5 bg-brand-blue text-surface rounded-md font-medium hover:bg-brand-navy transition-colors"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;