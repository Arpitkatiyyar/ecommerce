const accentStyles = {
  brand: 'bg-brand-500/15 text-brand-300',
  emerald: 'bg-emerald-500/15 text-emerald-300',
  sky: 'bg-sky-500/15 text-sky-300',
  amber: 'bg-amber-500/15 text-amber-300',
};

const StatCard = ({ label, value, icon, accent = 'brand' }) => (
  <div className="glass-panel rounded-3xl p-5">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="mt-2 text-3xl font-bold text-white">{value}</p>
      </div>
      <div className={`rounded-2xl p-3 ${accentStyles[accent] || accentStyles.brand}`}>{icon}</div>
    </div>
  </div>
);

export default StatCard;
