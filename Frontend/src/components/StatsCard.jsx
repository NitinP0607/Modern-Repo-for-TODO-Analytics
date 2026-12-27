const StatsCard = ({ title, count, icon, color }) => {
  const Icon = icon;

  return (
    <div
      className="bg-white border border-slate-200
      rounded-xl p-5 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <p className="text-slate-500 text-sm">{title}</p>

        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-slate-900 mt-4">{count}</h2>
    </div>
  );
};

export default StatsCard;
