import { PackageSearch } from 'lucide-react';

const EmptyState = ({ title, description, action }) => (
  <div className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-14 text-center">
    <div className="mb-4 rounded-2xl bg-brand-500/15 p-4 text-brand-300">
      <PackageSearch size={36} />
    </div>
    <h3 className="text-xl font-semibold text-white">{title}</h3>
    <p className="mt-2 max-w-xl text-sm text-slate-300">{description}</p>
    {action ? <div className="mt-6">{action}</div> : null}
  </div>
);

export default EmptyState;
