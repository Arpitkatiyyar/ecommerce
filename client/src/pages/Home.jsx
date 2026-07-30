import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { categories } from '../utils/catalog';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { getErrorMessage } from '../utils/errorMessage';
import toast from 'react-hot-toast';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const { data } = await api.get('/products?limit=8');
        setFeatured(data.products || []);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadFeatured();
  }, []);

  const handleAddToCart = async (productId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await addToCart(productId, 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="pb-16">
      <section className="page-shell py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <span className="badge bg-brand-500/15 text-brand-200 ring-1 ring-brand-500/20">Premium shopping experience</span>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white sm:text-6xl">
                Shop smarter with a modern e-commerce platform built for speed and style.
              </h1>
              <p className="max-w-2xl text-lg text-slate-300">
                Browse curated products, manage your cart with ease, and complete checkout in a clean responsive storefront with full admin control.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/products" className="btn-primary">
                Start Shopping <ArrowRight size={18} className="ml-2" />
              </Link>
              <Link to="/register" className="btn-secondary">
                Create Account
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: <ShieldCheck size={18} />, title: 'Secure checkout', text: 'JWT auth and role protection' },
                { icon: <Truck size={18} />, title: 'Fast delivery flow', text: 'Track order status easily' },
                { icon: <Sparkles size={18} />, title: 'Modern UI', text: 'Responsive design with Tailwind' },
              ].map((item) => (
                <div key={item.title} className="glass-panel rounded-3xl p-5">
                  <div className="mb-4 inline-flex rounded-2xl bg-brand-500/15 p-3 text-brand-300">{item.icon}</div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(251,191,36,0.12),transparent_26%)]" />
            <div className="relative space-y-6">
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <p className="text-sm text-slate-400">Featured categories</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <span key={category} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                      {category}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <p className="text-sm text-slate-400">Trusted by students, creators, and shop owners</p>
                <div className="mt-5 grid grid-cols-3 gap-4 text-center">
                  {[
                    ['20+', 'sample products'],
                    ['4', 'user roles'],
                    ['100%', 'responsive UI'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="text-2xl font-bold text-white">{value}</p>
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell space-y-6 py-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="section-heading">Featured Products</h2>
            <p className="muted-text mt-1">A curated selection of products ready for browsing and checkout.</p>
          </div>
          <Link to="/products" className="hidden text-sm font-semibold text-brand-300 hover:text-brand-200 sm:inline-flex">
            View all products
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading featured products" />
        ) : featured.length === 0 ? (
          <EmptyState title="No products found" description="Seed the database to load sample products, then refresh the page." />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product._id} product={product} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
