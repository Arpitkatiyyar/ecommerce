import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Pencil, Trash2, Plus } from 'lucide-react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import SearchBar from '../components/SearchBar';
import ResponsiveTable from '../components/ResponsiveTable';
import { formatCurrency } from '../utils/formatters';
import { getErrorMessage } from '../utils/errorMessage';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadProducts = async () => {
    try {
      const { data } = await api.get('/products?limit=100');
      setProducts(data.products || []);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const term = search.toLowerCase();
    return products.filter((product) =>
      [product.name, product.brand, product.category].some((value) => value.toLowerCase().includes(term))
    );
  }, [products, search]);

  const handleDelete = async (productId) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${productId}`);
      toast.success('Product deleted');
      setProducts((current) => current.filter((product) => product._id !== productId));
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  if (loading) return <LoadingSpinner label="Loading products" />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="section-heading">Product Management</h1>
          <p className="muted-text mt-1">Create, edit, search, and delete catalog items.</p>
        </div>
        <Link to="/admin/products/new" className="btn-primary">
          <Plus size={18} className="mr-2" /> Add Product
        </Link>
      </div>

      <SearchBar value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products by name, brand, or category..." />

      {filteredProducts.length === 0 ? (
        <EmptyState title="No products match" description="Try another search term or add new products to the catalog." />
      ) : (
        <ResponsiveTable columns={[ 'Product', 'Category', 'Brand', 'Price', 'Stock', 'Actions' ]}>
          {filteredProducts.map((product) => (
            <tr key={product._id} className="hover:bg-white/5">
              <td className="px-6 py-4">
                <div className="flex items-center gap-4">
                  <img src={product.imageUrl} alt={product.name} className="h-14 w-14 rounded-2xl object-cover" />
                  <div>
                    <p className="font-semibold text-white">{product.name}</p>
                    <p className="text-xs text-slate-400">{product.description.slice(0, 60)}...</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">{product.category}</td>
              <td className="px-6 py-4">{product.brand}</td>
              <td className="px-6 py-4">{formatCurrency(product.price)}</td>
              <td className="px-6 py-4">{product.stock}</td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <Link to={`/admin/products/${product._id}/edit`} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-white hover:bg-white/10">
                    <Pencil size={16} />
                  </Link>
                  <button onClick={() => handleDelete(product._id)} className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3 text-rose-200 hover:bg-rose-500/20">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </ResponsiveTable>
      )}
    </div>
  );
};

export default AdminProducts;
