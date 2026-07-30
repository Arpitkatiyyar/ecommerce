const LoadingSpinner = ({ label = 'Loading' }) => (
  <div className="flex min-h-[40vh] items-center justify-center">
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 text-center backdrop-blur-xl">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      <p className="text-sm font-medium text-slate-200">{label}</p>
    </div>
  </div>
);

export default LoadingSpinner;
