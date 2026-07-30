import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="page-shell flex min-h-[70vh] items-center justify-center py-16 text-center">
    <div className="glass-panel max-w-2xl rounded-[2rem] p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-300">404</p>
      <h1 className="mt-4 text-4xl font-black text-white">Page not found</h1>
      <p className="mt-4 text-slate-300">The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn-primary mt-8">
        Return home
      </Link>
    </div>
  </div>
);

export default NotFound;
