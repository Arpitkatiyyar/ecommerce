import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { formatCurrency, formatDate } from '../utils/formatters';
import { getErrorMessage } from '../utils/errorMessage';
import StatusBadge from '../components/StatusBadge';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data.order);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [id]);

  if (loading) return <LoadingSpinner label="Loading order details" />;
  if (!order) {
    return (
      <div className="page-shell py-12">
        <EmptyState title="Order not found" description="The selected order could not be loaded." action={<Link to="/orders" className="btn-primary">Back to orders</Link>} />
      </div>
    );
  }

  return (
    <div className="page-shell py-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-slate-400">Order #{order._id.slice(-8).toUpperCase()}</p>
          <h1 className="section-heading">Order Details</h1>
          <p className="muted-text mt-1">Placed on {formatDate(order.createdAt)}</p>
        </div>
        <StatusBadge status={order.orderStatus} />
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4">
          {order.products.map((item) => (
            <div key={item.product?._id || item.product} className="glass-panel flex flex-col gap-4 rounded-3xl p-4 sm:flex-row sm:items-center">
              <img src={item.imageUrl} alt={item.name} className="h-24 w-24 rounded-2xl object-cover" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                <p className="text-sm text-slate-400">Qty {item.quantity} x {formatCurrency(item.price)}</p>
              </div>
              <p className="text-lg font-bold text-brand-300">{formatCurrency(item.quantity * item.price)}</p>
            </div>
          ))}
        </div>

        <aside className="glass-panel h-fit rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white">Shipping Information</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <p><span className="text-slate-400">Name:</span> {order.shippingAddress.fullName}</p>
            <p><span className="text-slate-400">Phone:</span> {order.phoneNumber}</p>
            <p><span className="text-slate-400">Address:</span> {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pinCode}</p>
            <p><span className="text-slate-400">Payment:</span> {order.paymentMethod}</p>
          </div>
          <div className="mt-6 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span>{formatCurrency(order.totalPrice)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default OrderDetails;
