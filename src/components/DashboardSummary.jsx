import { Package, CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react';

export default function DashboardSummary({ products }) {
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.status === 'Active').length;
  const outOfStockProducts = products.filter((p) => p.stock === 0).length;

  const activePercent =
    totalProducts > 0 ? Math.round((activeProducts / totalProducts) * 100) : 0;
  const inStockPercent =
    totalProducts > 0
      ? Math.round(((totalProducts - outOfStockProducts) / totalProducts) * 100)
      : 0;

  const cards = [
    {
      label: 'Total Products',
      value: totalProducts.toLocaleString('en-IN'),
      pill: `${inStockPercent}%`,
      sublabel: 'in stock across catalog',
      icon: Package,
    },
    {
      label: 'Active Products',
      value: activeProducts.toLocaleString('en-IN'),
      pill: `${activePercent}%`,
      sublabel: 'of total inventory',
      icon: CheckCircle2,
    },
    {
      label: 'Out-of-Stock Products',
      value: outOfStockProducts.toLocaleString('en-IN'),
      pill: outOfStockProducts === 0 ? '0%' : `${100 - inStockPercent}%`,
      sublabel:
        outOfStockProducts > 0 ? 'requires restock' : 'all products stocked',
      icon: AlertTriangle,
    },
  ];

  return (
    <section
      aria-label="Dashboard summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {cards.map(({ label, value, pill, sublabel, icon: Icon }) => (
        <div
          key={label}
          className="glass-kpi rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[#5B5570]">{label}</p>
            <Icon className="h-4 w-4 text-[#5B5570]" />
          </div>

          <p className="mt-2 text-4xl font-bold tracking-tight tabular-nums text-[#18181B]">
            {value}
          </p>

          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EDE9FE] px-2.5 py-0.5 font-semibold text-[#5B46D6]">
              <TrendingUp className="h-3 w-3" />
              {pill}
            </span>
            <span className="text-[#5B5570]">{sublabel}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
