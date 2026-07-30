import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const ProductCard = ({ product, onAddToCart }) => (
  <article className="glass-panel group overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/10">
    <Link to={`/products/${product._id}`} className="block">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
          {product.category}
        </div>
      </div>
    </Link>
    <div className="space-y-4 p-5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link to={`/products/${product._id}`}>
              <h3 className="text-lg font-semibold text-white transition group-hover:text-brand-300">{product.name}</h3>
            </Link>
            <p className="mt-1 text-sm text-slate-400">{product.brand}</p>
          </div>
          <p className="text-lg font-bold text-brand-300">{formatCurrency(product.price)}</p>
        </div>
        <p className="mt-3 line-clamp-2 text-sm text-slate-300">{product.description}</p>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="badge bg-white/10 text-slate-200">Stock: {product.stock}</span>
        <button
          onClick={() => onAddToCart(product._id)}
          className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={product.stock <= 0}
        >
          <ShoppingCart size={16} /> Add
        </button>
      </div>
    </div>
  </article>
);

export default ProductCard;
