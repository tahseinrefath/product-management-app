import { Package, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function DashboardSummary({ products }) {
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.status === 'Active').length;
  const outOfStockProducts = products.filter((p) => p.stock === 0).length;

  const cards = [
    {
      label: 'Total Products',
      value: totalProducts,
      icon: Package,
      iconBg: 'bg-[#050606] text-[#C8FF00]',
    },
    {
      label: 'Active Products',
      value: activeProducts,
      icon: CheckCircle2,
      iconBg: 'bg-[#C8FF00] text-[#050606]',
    },
    {
      label: 'Out-of-Stock Products',
      value: outOfStockProducts,
      icon: AlertTriangle,
      iconBg: 'bg-[#050606] text-[#F5F3EF]',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map(({ label, value, icon: Icon, iconBg }) => (
        <div
          key={label}
          className="flex items-center justify-between rounded-xl border border-[#050606]/15 bg-[#F5F3EF] p-5 shadow-xs"
        >
          <div>
            <p className="text-sm font-medium text-[#050606]/70">{label}</p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-[#050606]">
              {value}
            </p>
          </div>
          <div className={`rounded-lg p-3 ${iconBg}`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      ))}
    </div>
  );
}
