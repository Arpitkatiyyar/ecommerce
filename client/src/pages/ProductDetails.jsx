import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { formatCurrency } from '../utils/formatters';
import { getErrorMessage } from '../utils/errorMessage';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data.product);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAdd = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await addToCart(id, quantity);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  if (loading) return <LoadingSpinner label="Loading product" />;
  if (!product) {
    return (
      <div className="page-shell py-12">
        <EmptyState title="Product not found" description="The requested product is unavailable or has been removed." action={<Link to="/products" className="btn-primary">Back to products</Link>} />
      </div>
    );
  }

  return (
    <div className="page-shell py-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-panel overflow-hidden rounded-[2rem]">
          <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="space-y-6">
          <span className="badge bg-brand-500/15 text-brand-200">{product.category}</span>
          <div>
            <h1 className="text-4xl font-black text-white">{product.name}</h1>
            <p className="mt-2 text-slate-400">{product.brand}</p>
          </div>
          <p className="text-lg leading-8 text-slate-300">{product.description}</p>
          <div className="flex items-end justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
            <div>
              <p className="text-sm text-slate-400">Price</p>
              <p className="text-3xl font-bold text-brand-300">{formatCurrency(product.price)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">Available stock</p>
              <p className="text-2xl font-bold text-white">{product.stock}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-200">Quantity</span>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(event) => setQuantity(Math.max(1, Math.min(product.stock, Number(event.target.value))))}
                className="input-field w-32"
              />
            </label>
            <button onClick={handleAdd} disabled={product.stock === 0} className="btn-primary disabled:cursor-not-allowed disabled:opacity-50">
              {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
            </button>
            <Link to="/products" className="btn-secondary">
              Back to products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
