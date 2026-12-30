export default function PackageCard({ pkg, onBuy }) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 bg-white">
      <div className="bg-navy text-white px-4 py-3 flex items-start justify-between">
        <div>
          <div className="text-[10px] tracking-wide uppercase opacity-80">
            {pkg.tier}
          </div>
          <div className="text-2xl font-bold">₦{pkg.price.toLocaleString()}</div>
        </div>
        <span className="bg-white text-navy text-[10px] font-semibold px-2 py-1 rounded-full">
          Owned {pkg.owned}/{pkg.maxOwned}
        </span>
      </div>
      <div className="grid grid-cols-4 text-center py-3 text-[11px] text-gray-500 border-b border-gray-100">
        <div>
          <div className="opacity-70">Daily Profit</div>
          <div className="text-navy font-semibold">₦{pkg.dailyProfit.toFixed(2)}</div>
        </div>
        <div>
          <div className="opacity-70">Total Profit</div>
          <div className="text-navy font-semibold">₦{pkg.totalProfit.toLocaleString()}</div>
        </div>
        <div>
          <div className="opacity-70">Capital + Profit</div>
          <div className="text-navy font-semibold">₦{pkg.capitalPlusProfit.toLocaleString()}</div>
        </div>
        <div>
          <div className="opacity-70">Duration</div>
          <div className="text-navy font-semibold">{pkg.durationDays} Days</div>
        </div>
      </div>
      <div className="p-3">
        <button
          onClick={() => onBuy(pkg)}
          className="w-full bg-navy text-white rounded-xl py-2.5 font-semibold text-sm"
        >
          Get Package
        </button>
      </div>
    </div>
  )
}
