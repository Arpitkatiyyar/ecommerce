import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import FormField from '../components/FormField';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { formatCurrency } from '../utils/formatters';
import { getErrorMessage } from '../utils/errorMessage';

const Checkout = () => {
  const { cart, setCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: user?.name || '',
      mobileNumber: '',
      address: '',
      city: '',
      state: '',
      pinCode: '',
      phoneNumber: '',
    },
  });

  const total = useMemo(() => cart.totalPrice, [cart.totalPrice]);

  const onSubmit = async (data) => {
    try {
      const payload = {
        shippingAddress: {
          fullName: data.fullName,
          mobileNumber: data.mobileNumber,
          address: data.address,
          city: data.city,
          state: data.state,
          pinCode: data.pinCode,
        },
        phoneNumber: data.phoneNumber || data.mobileNumber,
      };

      const response = await api.post('/orders', payload);
      setCart({ items: [], totalPrice: 0 });
      toast.success(response.data.message || 'Order placed successfully');
      navigate('/orders');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="page-shell py-10">
      <div className="mb-8">
        <h1 className="section-heading">Checkout</h1>
        <p className="muted-text mt-1">Cash on delivery order placement with automatic cart clearing after success.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <form onSubmit={handleSubmit(onSubmit)} className="glass-panel space-y-5 rounded-[2rem] p-6">
          <FormField label="Full Name" error={errors.fullName?.message}>
            <input className="input-field" {...register('fullName', { required: 'Full name is required' })} />
          </FormField>
          <FormField label="Mobile Number" error={errors.mobileNumber?.message}>
            <input className="input-field" {...register('mobileNumber', { required: 'Mobile number is required' })} />
          </FormField>
          <FormField label="Address" error={errors.address?.message}>
            <textarea rows="3" className="input-field" {...register('address', { required: 'Address is required' })} />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="City" error={errors.city?.message}>
              <input className="input-field" {...register('city', { required: 'City is required' })} />
            </FormField>
            <FormField label="State" error={errors.state?.message}>
              <input className="input-field" {...register('state', { required: 'State is required' })} />
            </FormField>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="PIN Code" error={errors.pinCode?.message}>
              <input className="input-field" {...register('pinCode', { required: 'PIN code is required' })} />
            </FormField>
            <FormField label="Phone Number" error={errors.phoneNumber?.message}>
              <input className="input-field" {...register('phoneNumber')} />
            </FormField>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
            Payment Method: <span className="font-semibold text-white">Cash On Delivery</span>
          </div>
          <button type="submit" disabled={isSubmitting || cart.items.length === 0} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {isSubmitting ? 'Placing order...' : 'Place order'}
          </button>
        </form>

        <aside className="glass-panel h-fit rounded-[2rem] p-6">
          <h2 className="text-xl font-bold text-white">Summary</h2>
          <div className="mt-5 space-y-4">
            {cart.items.map((item) => (
              <div key={item.product?._id || item.product} className="flex items-center justify-between gap-4 border-b border-white/5 pb-3 text-sm text-slate-300 last:border-none last:pb-0">
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p>Qty {item.quantity}</p>
                </div>
                <p>{formatCurrency(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
