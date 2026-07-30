import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import EmptyState from '../components/EmptyState';

const Cart = () => {
  const { cart, updateCartItem, removeCartItem, clearCart } = useCart();
  const navigate = useNavigate();

  const handleQuantity = async (item, nextQuantity) => {
    try {
      if (nextQuantity < 1) {
        await removeCartItem(item.product?._id || item.product);
        return;
      }
      await updateCartItem(item.product?._id || item.product, nextQuantity);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update cart');
    }
  };

  const handleRemove = async (item) => {
    try {
      await removeCartItem(item.product?._id || item.product);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to remove item');
    }
  };

  if (!cart.items.length) {
    return (
      <div className="page-shell py-12">
        <EmptyState
          title="Your cart is empty"
          description="Add products to your cart before moving to checkout."
          action={<Link to="/products" className="btn-primary">Continue shopping</Link>}
        />
      </div>
    );
  }

  return (
    <div className="page-shell py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="section-heading">Cart</h1>
          <p className="muted-text mt-1">Manage quantities, remove items, and proceed to checkout.</p>
        </div>
        <button onClick={clearCart} className="btn-secondary">
          <ShoppingBag size={16} className="mr-2" /> Clear cart
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {cart.items.map((item) => {
            const productId = item.product?._id || item.product;
            return (
              <div key={productId} className="glass-panel flex flex-col gap-4 rounded-3xl p-4 sm:flex-row sm:items-center">
                <img src={item.imageUrl} alt={item.name} className="h-28 w-28 rounded-2xl object-cover" />
                <div className="flex-1 space-y-2">
                  <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                  <p className="text-sm text-slate-400">{formatCurrency(item.price)} each</p>
                  <div className="flex items-center gap-3">
                    <button onClick={() => handleQuantity(item, item.quantity - 1)} className="rounded-xl border border-white/10 bg-white/5 p-2 text-white hover:bg-white/10">
                      <Minus size={16} />
                    </button>
                    <span className="min-w-10 text-center font-semibold text-white">{item.quantity}</span>
                    <button onClick={() => handleQuantity(item, item.quantity + 1)} className="rounded-xl border border-white/10 bg-white/5 p-2 text-white hover:bg-white/10">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-3 sm:items-end">
                  <p className="text-lg font-bold text-brand-300">{formatCurrency(item.price * item.quantity)}</p>
                  <button onClick={() => handleRemove(item)} className="inline-flex items-center gap-2 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-200 hover:bg-rose-500/20">
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="glass-panel h-fit rounded-3xl p-6">
          <h2 className="text-xl font-bold text-white">Order summary</h2>
          <div className="mt-6 space-y-3 text-sm text-slate-300">
            <div className="flex items-center justify-between">
              <span>Items</span>
              <span>{cart.items.reduce((sum, item) => sum + item.quantity, 0)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(cart.totalPrice)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-base font-semibold text-white">
              <span>Total</span>
              <span>{formatCurrency(cart.totalPrice)}</span>
            </div>
          </div>
          <button onClick={() => navigate('/checkout')} className="btn-primary mt-6 w-full">
            Proceed to checkout
          </button>
          <Link to="/products" className="btn-secondary mt-3 w-full">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
