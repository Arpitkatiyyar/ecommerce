import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, ShoppingBag, Store, UserCircle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const navLinkClass = ({ isActive }) =>
  `rounded-xl px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="page-shell flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 font-bold tracking-tight text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/20">
            <Store size={20} />
          </span>
          <span className="text-lg">SnapMart </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
          <NavLink to="/orders" className={navLinkClass}>
            My Orders
          </NavLink>
          {isAdmin ? (
            <NavLink to="/admin/dashboard" className={navLinkClass}>
              Admin
            </NavLink>
          ) : null}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <NavLink to="/cart" className="relative rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">
            <span className="flex items-center gap-2">
              <ShoppingBag size={16} /> Cart
            </span>
            {cartCount > 0 ? (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-500 px-2 text-xs font-bold text-white">
                {cartCount}
              </span>
            ) : null}
          </NavLink>
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link to="/profile" className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:bg-white/10">
                <UserCircle size={16} /> {user?.name?.split(' ')[0] || 'Profile'}
              </Link>
              <button onClick={handleLogout} className="btn-secondary px-4 py-2">
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link className="btn-secondary px-4 py-2" to="/login">
                Login
              </Link>
              <Link className="btn-primary px-4 py-2" to="/register">
                Register
              </Link>
            </div>
          )}
        </div>

        <button
          onClick={() => setOpen((value) => !value)}
          className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-slate-950/95 md:hidden">
          <div className="page-shell flex flex-col gap-2 py-4">
            <NavLink to="/" className={navLinkClass} onClick={() => setOpen(false)} end>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClass} onClick={() => setOpen(false)}>
              Products
            </NavLink>
            <NavLink to="/cart" className={navLinkClass} onClick={() => setOpen(false)}>
              Cart ({cartCount})
            </NavLink>
            <NavLink to="/orders" className={navLinkClass} onClick={() => setOpen(false)}>
              My Orders
            </NavLink>
            {isAdmin ? (
              <NavLink to="/admin/dashboard" className={navLinkClass} onClick={() => setOpen(false)}>
                Admin Dashboard
              </NavLink>
            ) : null}
            {isAuthenticated ? (
              <>
                <NavLink to="/profile" className={navLinkClass} onClick={() => setOpen(false)}>
                  Profile
                </NavLink>
                <button onClick={handleLogout} className="btn-secondary mt-2 justify-start px-4 py-3">
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link className="btn-secondary flex-1" to="/login" onClick={() => setOpen(false)}>
                  Login
                </Link>
                <Link className="btn-primary flex-1" to="/register" onClick={() => setOpen(false)}>
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
