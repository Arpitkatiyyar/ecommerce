import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import SearchBar from '../components/SearchBar';
import ProductFilters from '../components/ProductFilters';
import api from '../services/api';
import useDebounce from '../hooks/useDebounce';
import { categories } from '../utils/catalog';
import { getErrorMessage } from '../utils/errorMessage';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (debouncedSearch) params.set('search', debouncedSearch);
        if (category !== 'All') params.set('category', category);
        if (sortBy !== 'latest') params.set('sortBy', sortBy);
        params.set('page', page.toString());
        params.set('limit', '24');

        const { data } = await api.get(`/products?${params.toString()}`);
        setProducts(data.products || []);
        setPages(data.pages || 1);
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [debouncedSearch, category, sortBy, page]);

  const handleAddToCart = async (productId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await addToCart(productId, 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const activeFilters = useMemo(() => products.length, [products]);

  return (
    <div className="page-shell py-10">
      <div className="mb-8 space-y-4">
        <div>
          <h1 className="section-heading">Products</h1>
          <p className="muted-text mt-1">Search, filter, and sort the catalog by category or price.</p>
        </div>
        <SearchBar value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by product name..." />
        <ProductFilters
          categories={categories}
          category={category}
          sortBy={sortBy}
          onCategoryChange={(event) => {
            setCategory(event.target.value);
            setPage(1);
          }}
          onSortChange={(event) => setSortBy(event.target.value)}
        />
      </div>

      {loading ? (
        <LoadingSpinner label="Loading products" />
      ) : products.length === 0 ? (
        <EmptyState
          title="No matching products"
          description="Try another search term, switch categories, or reset the sort option to discover products."
        />
      ) : (
        <>
          <div className="mb-5 flex items-center justify-between text-sm text-slate-400">
            <p>{activeFilters} products on this page</p>
            <p>Page {page} of {pages}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} onAddToCart={handleAddToCart} />
            ))}
          </div>
          {pages > 1 ? (
            <div className="mt-10 flex items-center justify-center gap-3">
              <button
                className="btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
              >
                Previous
              </button>
              <span className="text-sm text-slate-400">{page} / {pages}</span>
              <button
                className="btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
                onClick={() => setPage((current) => Math.min(pages, current + 1))}
                disabled={page === pages}
              >
                Next
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
};

export default Products;
