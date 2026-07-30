import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { formatCurrency, formatDate } from '../utils/formatters';
import { getErrorMessage } from '../utils/errorMessage';
import StatusBadge from '../components/StatusBadge';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const { data } = await api.get('/orders');
        setOrders(data.orders || []);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) return <LoadingSpinner label="Loading orders" />;

  return (
    <div className="page-shell py-10">
      <div className="mb-8">
        <h1 className="section-heading">My Orders</h1>
        <p className="muted-text mt-1">Review your order history and track fulfillment progress.</p>
      </div>

      {orders.length === 0 ? (
        <EmptyState title="No orders yet" description="Complete checkout to see your orders here." action={<Link to="/products" className="btn-primary">Start shopping</Link>} />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link key={order._id} to={`/orders/${order._id}`} className="glass-panel block rounded-3xl p-5 transition hover:-translate-y-0.5 hover:bg-white/10">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm text-slate-400">Order #{order._id.slice(-8).toUpperCase()}</p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{order.products.length} products</h3>
                  <p className="mt-2 text-sm text-slate-400">Placed on {formatDate(order.createdAt)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <StatusBadge status={order.orderStatus} />
                  <div className="text-right">
                    <p className="text-sm text-slate-400">Total</p>
                    <p className="text-lg font-bold text-brand-300">{formatCurrency(order.totalPrice)}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
