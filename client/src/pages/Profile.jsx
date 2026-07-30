import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, isAdmin, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="page-shell py-10">
      <div className="mb-8">
        <h1 className="section-heading">Profile</h1>
        <p className="muted-text mt-1">View your account information and access role-specific areas.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="glass-panel rounded-[2rem] p-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-500/15 text-3xl font-bold text-brand-200">
            {user.name?.charAt(0)?.toUpperCase()}
          </div>
          <h2 className="mt-6 text-2xl font-bold text-white">{user.name}</h2>
          <p className="mt-1 text-slate-400">{user.email}</p>
          <span className="badge mt-4 bg-white/10 text-slate-200">{user.role}</span>
          <div className="mt-6 flex flex-col gap-3">
            {isAdmin ? <Link to="/admin/dashboard" className="btn-primary">Open admin dashboard</Link> : null}
            <Link to="/orders" className="btn-secondary">View orders</Link>
            <button onClick={logout} className="btn-secondary">Logout</button>
          </div>
        </div>

        <div className="glass-panel rounded-[2rem] p-6">
          <h2 className="text-xl font-bold text-white">Account Overview</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Authenticated', value: 'Yes' },
              { label: 'Role', value: user.role },
              { label: 'Shopping cart', value: 'Available' },
              { label: 'Order tracking', value: 'Enabled' },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-slate-400">{item.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
