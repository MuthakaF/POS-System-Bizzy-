import React from 'react';
import { useBCOS } from '../context/BCOSContext';
import { KitchenOrderItem } from '../types/bcos';
import { ChefHat, Clock, CheckCircle2, Flame, ArrowRight } from 'lucide-react';

export const KitchenDisplaySystem: React.FC = () => {
  const { kitchenOrders, updateKitchenItemStatus } = useBCOS();

  const columns: { status: KitchenOrderItem['status']; label: string; bg: string; border: string; text: string }[] = [
    { status: 'queued', label: 'Queued', bg: 'bg-rose-50/50', border: 'border-rose-200', text: 'text-rose-800' },
    { status: 'preparing', label: 'In Prep', bg: 'bg-amber-50/50', border: 'border-amber-200', text: 'text-amber-800' },
    { status: 'ready', label: 'Ready', bg: 'bg-emerald-50/50', border: 'border-emerald-200', text: 'text-emerald-800' },
    { status: 'served', label: 'Served', bg: 'bg-[#F5F2F0]', border: 'border-[#E8E2DD]', text: 'text-[#706860]' },
  ];

  const getNextStatus = (current: KitchenOrderItem['status']): KitchenOrderItem['status'] | null => {
    if (current === 'queued') return 'preparing';
    if (current === 'preparing') return 'ready';
    if (current === 'ready') return 'served';
    return null;
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      {/* KDS Header */}
      <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <ChefHat className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Kitchen Display (KDS)</h2>
            <p className="text-xs text-[#8C847C]">
              Order status & ticket prep queue
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-600 animate-ping" />
          <span className="text-[#3C3833] font-bold">{kitchenOrders.length} Tickets</span>
        </div>
      </div>

      {/* KDS Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((col) => {
          const colItems = kitchenOrders.filter((k) => k.status === col.status);

          return (
            <div
              key={col.status}
              className={`border rounded-2xl p-4 space-y-3 min-h-[400px] flex flex-col justify-start ${col.bg} ${col.border}`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#E8E2DD]">
                <h3 className={`font-bold text-xs uppercase tracking-wider ${col.text}`}>{col.label}</h3>
                <span className="text-xs font-mono font-bold bg-white px-2 py-0.5 rounded border border-[#E8E2DD] text-[#2C2A26]">
                  {colItems.length}
                </span>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                {colItems.length === 0 ? (
                  <div className="text-center py-12 text-[#8C847C] text-xs">No tickets.</div>
                ) : (
                  colItems.map((item) => {
                    const nextStatus = getNextStatus(item.status);

                    return (
                      <div
                        key={item.id}
                        className="bg-white border border-[#E8E2DD] rounded-xl p-3.5 space-y-2 shadow-sm hover:border-[#4A5D4E] transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#2C2A26]">
                            {item.tableNumber ? `Table #${item.tableNumber}` : 'Takeout'}
                          </span>
                          <span className="text-[10px] text-[#8C847C] font-mono flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[#4A5D4E]" />
                            {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        <div>
                          <div className="text-xs font-bold text-[#2C2A26]">
                            {item.quantity}x {item.itemName}
                          </div>
                          {item.modifiers.length > 0 && (
                            <div className="text-[10px] text-[#4A5D4E] italic mt-0.5 font-mono">
                              {item.modifiers.join(', ')}
                            </div>
                          )}
                        </div>

                        {nextStatus && (
                          <button
                            onClick={() => updateKitchenItemStatus(item.id, nextStatus)}
                            className="w-full mt-2 py-1.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <span>Mark {nextStatus}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
