import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PackagePlus, ShoppingCart, Users, Boxes } from 'lucide-react';

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
    isActive ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20' : 'text-slate-300 hover:bg-white/5 hover:text-white'
  }`;

const AdminSidebar = () => (
  <aside className="glass-panel sticky top-24 h-fit rounded-3xl p-4">
    <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.3em] text-slate-400">Admin Menu</p>
    <nav className="space-y-2">
      <NavLink to="/admin/dashboard" className={linkClass}>
        <LayoutDashboard size={18} /> Dashboard
      </NavLink>
      <NavLink to="/admin/products" className={linkClass}>
        <Boxes size={18} /> Products
      </NavLink>
      <NavLink to="/admin/products/new" className={linkClass}>
        <PackagePlus size={18} /> Add Product
      </NavLink>
      <NavLink to="/admin/orders" className={linkClass}>
        <ShoppingCart size={18} /> Orders
      </NavLink>
      <NavLink to="/admin/users" className={linkClass}>
        <Users size={18} /> Users
      </NavLink>
    </nav>
  </aside>
);

export default AdminSidebar;
