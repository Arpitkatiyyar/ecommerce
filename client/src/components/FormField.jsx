const FormField = ({ label, error, children, hint }) => (
  <label className="block space-y-2">
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm font-semibold text-slate-200">{label}</span>
      {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
    </div>
    {children}
    {error ? <p className="text-sm text-rose-300">{error}</p> : null}
  </label>
);

export default FormField;
