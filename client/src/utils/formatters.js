export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value || 0);

export const formatDate = (value) =>
  new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));

export const getStatusClass = (status) => {
  switch (status) {
    case 'Delivered':
      return 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/20';
    case 'Shipped':
      return 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/20';
    case 'Processing':
      return 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/20';
    case 'Cancelled':
      return 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/20';
    default:
      return 'bg-white/10 text-slate-200 ring-1 ring-white/10';
  }
};
