
function StatCard({ title, value, icon: Icon, color, description }) {
  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-gray-800 bg-[#111827] p-4 transition duration-200 hover:border-indigo-500/50 sm:p-5">

      {/* Card Header */}
      <div className="flex items-center justify-between gap-3">

        <p className="min-w-0 text-sm font-medium text-gray-400">
          {title}
        </p>

        <div className={`shrink-0 rounded-lg p-2.5 sm:p-3 ${color}`}>
          <Icon size={20} className="text-white" />
        </div>

      </div>

      {/* Value */}
      <h2 className="mt-4 text-2xl font-bold text-white sm:mt-5 sm:text-3xl">
        {value}
      </h2>

      {/* Description */}
      <p className="mt-2 break-words text-xs text-gray-500">
        {description}
      </p>

    </div>
  );
}

export default StatCard;
