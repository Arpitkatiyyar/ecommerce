const SearchBar = ({ value, onChange, placeholder = 'Search products...' }) => (
  <div className="relative">
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="input-field pl-12"
    />
    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">⌕</span>
  </div>
);

export default SearchBar;
