const ProductFilters = ({ categories, category, sortBy, onCategoryChange, onSortChange }) => (
  <div className="glass-panel grid gap-4 rounded-3xl p-4 md:grid-cols-2 lg:grid-cols-3">
    <label className="space-y-2">
      <span className="text-sm font-semibold text-slate-200">Category</span>
      <select value={category} onChange={onCategoryChange} className="input-field">
        <option value="All">All Categories</option>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
    <label className="space-y-2">
      <span className="text-sm font-semibold text-slate-200">Sort</span>
      <select value={sortBy} onChange={onSortChange} className="input-field">
        <option value="latest">Newest</option>
        <option value="priceLow">Price Low to High</option>
        <option value="priceHigh">Price High to Low</option>
      </select>
    </label>
    <div className="flex items-end justify-start">
      <p className="text-sm text-slate-400">Search filters update the product listing instantly.</p>
    </div>
  </div>
);

export default ProductFilters;
