import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Boxes, IndianRupee, ShoppingCart, Users } from 'lucide-react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import StatCard from '../components/StatCard';
import ResponsiveTable from '../components/ResponsiveTable';
import StatusBadge from '../components/StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';
import { getErrorMessage } from '../utils/errorMessage';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsResponse, ordersResponse] = await Promise.all([
          api.get('/dashboard/stats'),
          api.get('/orders'),
        ]);
        setStats(statsResponse.data.stats);
        setRecentOrders((ordersResponse.data.orders || []).slice(0, 5));
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) return <LoadingSpinner label="Loading dashboard" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-heading">Admin Dashboard</h1>
        <p className="muted-text mt-1">Track business totals, revenue, and recent order activity.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Users" value={stats?.totalUsers ?? 0} icon={<Users size={22} />} />
        <StatCard label="Total Products" value={stats?.totalProducts ?? 0} icon={<Boxes size={22} />} />
        <StatCard label="Total Orders" value={stats?.totalOrders ?? 0} icon={<ShoppingCart size={22} />} />
        <StatCard label="Total Revenue" value={formatCurrency(stats?.totalRevenue ?? 0)} icon={<IndianRupee size={22} />} />
      </div>

      <div>
        <h2 className="mb-4 text-xl font-bold text-white">Recent Orders</h2>
        <ResponsiveTable columns={[ 'Order', 'Customer', 'Status', 'Total', 'Date' ]}>
          {recentOrders.map((order) => (
            <tr key={order._id} className="hover:bg-white/5">
              <td className="px-6 py-4 font-medium text-white">#{order._id.slice(-8).toUpperCase()}</td>
              <td className="px-6 py-4">{order.user?.name}</td>
              <td className="px-6 py-4"><StatusBadge status={order.orderStatus} /></td>
              <td className="px-6 py-4">{formatCurrency(order.totalPrice)}</td>
              <td className="px-6 py-4">{formatDate(order.createdAt)}</td>
            </tr>
          ))}
        </ResponsiveTable>
      </div>
    </div>
  );
};

export default AdminDashboard;
