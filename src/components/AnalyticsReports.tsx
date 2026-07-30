import React from 'react';
import { useBCOS } from '../context/BCOSContext';
import { getRolePermissions } from '../utils/permissions';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { BarChart3, Download, Package, Users, Lock, TrendingUp, ShieldAlert } from 'lucide-react';

export const AnalyticsReports: React.FC = () => {
  const { transactions, products, activeEnterprise, currentUser } = useBCOS();
  const permissions = getRolePermissions(currentUser.role);

  // Aggregate metrics
  const totalRevenue = transactions.reduce((acc, t) => acc + t.total, 0);
  const totalTaxCollected = transactions.reduce((acc, t) => acc + t.taxAmount, 0);
  const totalInventoryValuation = products.reduce((acc, p) => acc + p.stockQuantity * p.costPrice, 0);

  // Chart Data: Hourly Sales Trend
  const hourlySalesData = [
    { hour: '8 AM', sales: 120 },
    { hour: '10 AM', sales: 340 },
    { hour: '12 PM', sales: 680 },
    { hour: '2 PM', sales: 520 },
    { hour: '4 PM', sales: 890 },
    { hour: '6 PM', sales: 410 },
  ];

  // Chart Data: Sales by Category
  const categoryData = [
    { name: 'Smartphones / Tech', value: 3800 },
    { name: 'Accessories', value: 1250 },
    { name: 'Audio & Chargers', value: 940 },
    { name: 'Services / Logistics', value: 450 },
  ];

  const handleExportCSV = () => {
    if (!permissions.canExportData) {
      alert('Data export restricted. Only Enterprise Admin can download sensitive financial records.');
      return;
    }

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Receipt,Cashier,Subtotal,Tax,Total,Payment,Timestamp\n' +
      transactions
        .map(
          (t) =>
            `${t.receiptNumber},${t.cashierName},${t.subtotal},${t.taxAmount},${t.total},${t.paymentMethod},${t.timestamp}`
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `BCOS_Analytics_Report_${activeEnterprise?.code || 'Export'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      {/* Header */}
      <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">
              {permissions.workspaceTitle} Reports & Analytics
            </h2>
            <p className="text-xs text-[#8C847C]">
              {permissions.canViewFinancials
                ? 'Comprehensive enterprise financials, tax liability & valuation'
                : 'Operational metrics & daily activity summary'}
            </p>
          </div>
        </div>

        {permissions.canExportData ? (
          <button
            onClick={handleExportCSV}
            className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 text-xs text-[#8C847C] bg-[#F5F2F0] px-3 py-1.5 rounded-xl border border-[#E8E2DD]">
            <Lock className="w-3.5 h-3.5 text-amber-700" />
            <span>Export Restricted</span>
          </div>
        )}
      </div>

      {/* Role Notice Pill */}
      {!permissions.canViewBuyingCosts && (
        <div className="bg-blue-50 border border-blue-200 text-blue-900 text-xs p-3.5 rounded-xl flex items-center gap-2.5">
          <ShieldAlert className="w-4 h-4 text-blue-700 shrink-0" />
          <span>
            <strong>Zero Trust Access Control:</strong> Buying costs, gross profit margins, and enterprise financial settings are hidden for your active role ({currentUser.role.replace('enterprise_', '').toUpperCase()}).
          </span>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {permissions.canViewFinancials ? (
          <>
            <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
              <span className="text-xs text-[#8C847C] font-semibold">Total Gross Revenue</span>
              <div className="text-2xl font-black text-[#4A5D4E] font-mono">${totalRevenue.toFixed(2)}</div>
              <p className="text-[10px] text-emerald-700 font-medium">{transactions.length} sales processed</p>
            </div>

            <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
              <span className="text-xs text-[#8C847C] font-semibold">
                Tax Collected ({activeEnterprise?.storeSettings.taxRate || 8.5}%)
              </span>
              <div className="text-2xl font-black text-[#2C2A26] font-mono">${totalTaxCollected.toFixed(2)}</div>
              <p className="text-[10px] text-[#706860] font-medium">Billed to tax authority</p>
            </div>

            <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
              <span className="text-xs text-[#8C847C] font-semibold">Catalog Inventory Valuation</span>
              <div className="text-2xl font-black text-[#2C2A26] font-mono">${totalInventoryValuation.toFixed(2)}</div>
              <p className="text-[10px] text-[#706860] font-medium">{products.length} catalog items</p>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
              <span className="text-xs text-[#8C847C] font-semibold">Daily Sales Processed</span>
              <div className="text-2xl font-black text-[#4A5D4E] font-mono">{transactions.length}</div>
              <p className="text-[10px] text-emerald-700 font-medium">Completed shift transactions</p>
            </div>

            <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
              <span className="text-xs text-[#8C847C] font-semibold">Active Catalog Products</span>
              <div className="text-2xl font-black text-[#2C2A26] font-mono">{products.length}</div>
              <p className="text-[10px] text-[#706860] font-medium">In stock items</p>
            </div>

            <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
              <span className="text-xs text-[#8C847C] font-semibold">Shift Status</span>
              <div className="text-xl font-bold text-emerald-800 font-mono flex items-center gap-1.5 pt-1">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-pulse" />
                Active Shift
              </div>
              <p className="text-[10px] text-[#706860] font-medium">Store Operational</p>
            </div>
          </>
        )}
      </div>

      {/* Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Sales Bar Chart */}
        <div className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
          <h3 className="font-bold text-[#2C2A26] text-sm">Hourly Transaction Frequency</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlySalesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E2DD" />
                <XAxis dataKey="hour" stroke="#8C847C" fontSize={11} />
                <YAxis stroke="#8C847C" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FDFCFB', borderColor: '#E8E2DD', borderRadius: '12px', color: '#2C2A26' }}
                />
                <Bar dataKey="sales" fill="#4A5D4E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Distribution Pie Chart */}
        <div className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
          <h3 className="font-bold text-[#2C2A26] text-sm">Category Transaction Volume</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#4A5D4E', '#3D4E41', '#8C847C', '#D6D0C9'][index % 4]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#FDFCFB', borderColor: '#E8E2DD', borderRadius: '12px', color: '#2C2A26' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

