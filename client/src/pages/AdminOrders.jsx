import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ResponsiveTable from '../components/ResponsiveTable';
import StatusBadge from '../components/StatusBadge';
import { formatCurrency, formatDate } from '../utils/formatters';
import { getErrorMessage } from '../utils/errorMessage';

const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    try {
      const { data } = await api.put(`/orders/${orderId}/status`, { status });
      setOrders((current) => current.map((order) => (order._id === orderId ? data.order : order)));
      toast.success('Order status updated');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  if (loading) return <LoadingSpinner label="Loading orders" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-heading">Order Management</h1>
        <p className="muted-text mt-1">Review every order and update its fulfillment state.</p>
      </div>

      {orders.length === 0 ? (
        <EmptyState title="No orders available" description="Orders will appear here after customers complete checkout." />
      ) : (
        <ResponsiveTable columns={[ 'Order', 'Customer', 'Status', 'Total', 'Date', 'Actions' ]}>
          {orders.map((order) => (
            <tr key={order._id} className="hover:bg-white/5">
              <td className="px-6 py-4 font-medium text-white">#{order._id.slice(-8).toUpperCase()}</td>
              <td className="px-6 py-4">{order.user?.name}</td>
              <td className="px-6 py-4"><StatusBadge status={order.orderStatus} /></td>
              <td className="px-6 py-4">{formatCurrency(order.totalPrice)}</td>
              <td className="px-6 py-4">{formatDate(order.createdAt)}</td>
              <td className="px-6 py-4">
                <select
                  value={order.orderStatus}
                  onChange={(event) => updateStatus(order._id, event.target.value)}
                  className="input-field max-w-40"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </ResponsiveTable>
      )}
    </div>
  );
};

export default AdminOrders;
