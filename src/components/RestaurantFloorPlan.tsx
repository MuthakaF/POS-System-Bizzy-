import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { TableOrder, Product } from '../types/bcos';
import { SlideDrawer } from './SlideDrawer';
import {
  Utensils,
  Users,
  Flame,
  Plus,
  X,
  CreditCard,
} from 'lucide-react';

export const RestaurantFloorPlan: React.FC = () => {
  const {
    tables,
    updateTableStatus,
    addTableOrderItem,
    fireTableOrderToKitchen,
    products,
    processSale,
  } = useBCOS();

  const [selectedArea, setSelectedArea] = useState<string>('All');
  const [selectedTable, setSelectedTable] = useState<TableOrder | null>(null);
  const [showAddMenuModal, setShowAddMenuModal] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedModifiers, setSelectedModifiers] = useState<string[]>([]);

  const areas = ['All', 'Indoor Main', 'Patio Garden', 'VIP Lounge', 'Bar Counter'];

  const filteredTables = tables.filter(
    (t) => selectedArea === 'All' || t.area === selectedArea
  );

  const getStatusBadge = (status: TableOrder['status']) => {
    switch (status) {
      case 'available':
        return { label: 'Available', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      case 'occupied':
        return { label: 'Occupied', bg: 'bg-rose-50 text-rose-800 border-rose-200' };
      case 'billing':
        return { label: 'Billing', bg: 'bg-amber-50 text-amber-800 border-amber-200' };
      case 'reserved':
        return { label: 'Reserved', bg: 'bg-[#F5F2F0] text-[#4A5D4E] border-[#E8E2DD]' };
      default:
        return { label: 'Dirty', bg: 'bg-[#E8E2DD] text-[#5A544E]' };
    }
  };

  const handleAddDishToTable = () => {
    if (selectedTable && selectedProduct) {
      addTableOrderItem(selectedTable.id, selectedProduct, selectedModifiers);
      setSelectedProduct(null);
      setSelectedModifiers([]);
      setShowAddMenuModal(false);

      const updatedTable = tables.find((t) => t.id === selectedTable.id);
      if (updatedTable) setSelectedTable(updatedTable);
    }
  };

  const handleFireToKitchen = () => {
    if (selectedTable) {
      fireTableOrderToKitchen(selectedTable.id);
      alert(`Order for Table ${selectedTable.tableNumber} fired to Kitchen (KDS)!`);
    }
  };

  const handleCheckoutTable = () => {
    if (!selectedTable || selectedTable.items.length === 0) return;
    processSale('card');
    updateTableStatus(selectedTable.id, 'available', 0);
    alert(`Table ${selectedTable.tableNumber} bill paid. Table cleared.`);
    setSelectedTable(null);
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      {/* Top Header & Floor Area Selector */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <Utensils className="w-5 h-5 text-[#4A5D4E]" />
            <h2 className="text-lg font-bold text-[#2C2A26]">Floor Plan</h2>
          </div>
          <p className="text-xs text-[#8C847C] mt-0.5">
            Table management & kitchen firing pipeline
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {areas.map((area) => (
            <button
              key={area}
              onClick={() => setSelectedArea(area)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedArea === area
                  ? 'bg-[#4A5D4E] text-[#FDFCFB] shadow-sm'
                  : 'bg-[#F5F2F0] text-[#706860] border border-[#E8E2DD] hover:bg-[#EBE7E4]'
              }`}
            >
              {area}
            </button>
          ))}
        </div>
      </div>

      {/* Table Layout Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredTables.map((table) => {
          const badge = getStatusBadge(table.status);

          return (
            <div
              key={table.id}
              onClick={() => setSelectedTable(table)}
              className="bg-white border border-[#E8E2DD] hover:border-[#4A5D4E] rounded-2xl p-4 cursor-pointer transition-all hover:shadow-md flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#8C847C] uppercase font-bold">{table.area}</span>
                  <h3 className="text-base font-black text-[#2C2A26]">Table #{table.tableNumber}</h3>
                </div>

                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.bg}`}>
                  {badge.label}
                </span>
              </div>

              <div className="space-y-1 text-xs text-[#706860]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> Guests:</span>
                  <span className="font-bold text-[#2C2A26]">{table.guests} / {table.seats}</span>
                </div>

                {table.waiterName && (
                  <div className="flex items-center justify-between">
                    <span>Staff:</span>
                    <span className="font-semibold text-[#3C3833]">{table.waiterName}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#E8E2DD] flex items-center justify-between text-xs">
                <span className="text-[#8C847C] font-mono">{table.items.length} items</span>
                <span className="font-bold text-[#4A5D4E] font-mono">${table.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* SlideDrawer for Selected Table */}
      <SlideDrawer
        isOpen={!!selectedTable}
        onClose={() => setSelectedTable(null)}
        title={selectedTable ? `Table #${selectedTable.tableNumber} Order` : ''}
        subtitle={selectedTable ? `${selectedTable.area} • ${selectedTable.guests} Guests` : ''}
      >
        {selectedTable && (
          <div className="space-y-5">
            {/* Table Order Items List */}
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1 divide-y divide-[#E8E2DD]">
              {selectedTable.items.length === 0 ? (
                <div className="text-center py-8 text-[#8C847C] text-xs">No items ordered yet.</div>
              ) : (
                selectedTable.items.map((item, idx) => (
                  <div key={idx} className="pt-2 first:pt-0 flex items-start justify-between text-xs">
                    <div>
                      <div className="font-bold text-[#2C2A26]">{item.product.name} (x{item.quantity})</div>
                      {item.selectedModifiers.length > 0 && (
                        <div className="text-[10px] text-[#4A5D4E] italic font-medium">
                          {item.selectedModifiers.join(', ')}
                        </div>
                      )}
                    </div>
                    <div className="font-mono font-bold text-[#2C2A26]">${item.lineTotal.toFixed(2)}</div>
                  </div>
                ))
              )}
            </div>

            {/* Total */}
            <div className="pt-3 border-t border-[#E8E2DD] flex items-center justify-between font-bold text-sm">
              <span>Total Amount</span>
              <span className="text-[#4A5D4E] font-mono">${selectedTable.totalAmount.toFixed(2)}</span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                onClick={() => setShowAddMenuModal(true)}
                className="w-full py-2 bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#4A5D4E] border border-[#E8E2DD] font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Add Menu Items
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleFireToKitchen}
                  disabled={selectedTable.items.length === 0}
                  className="py-2.5 bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Flame className="w-4 h-4" />
                  Fire KDS
                </button>

                <button
                  onClick={handleCheckoutTable}
                  disabled={selectedTable.items.length === 0}
                  className="py-2.5 bg-[#4A5D4E] hover:bg-[#3D4E41] disabled:opacity-40 text-[#FDFCFB] font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <CreditCard className="w-4 h-4" />
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </SlideDrawer>

      {/* Add Dish & Order Modifiers Modal */}
      {showAddMenuModal && selectedTable && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2DD] rounded-2xl w-full max-w-md p-5 text-[#3C3833] shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8E2DD] pb-2">
              <h4 className="font-bold text-sm text-[#2C2A26]">Add Dish to Table #{selectedTable.tableNumber}</h4>
              <button onClick={() => setShowAddMenuModal(false)} className="text-[#8C847C] hover:text-[#2C2A26]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {products.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSelectedProduct(p);
                      setSelectedModifiers([]);
                    }}
                    className={`w-full p-2 rounded-xl text-left border text-xs flex items-center justify-between transition-colors ${
                      selectedProduct?.id === p.id
                        ? 'bg-[#4A5D4E] border-[#3D4E41] text-[#FDFCFB] font-bold'
                        : 'bg-[#F5F2F0] border-[#E8E2DD] text-[#3C3833] hover:bg-[#EBE7E4]'
                    }`}
                  >
                    <span>{p.name}</span>
                    <span className="font-mono">${p.price.toFixed(2)}</span>
                  </button>
                ))}
              </div>

              {selectedProduct && selectedProduct.modifiers && selectedProduct.modifiers.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#E8E2DD]">
                  <label className="block text-xs font-bold text-[#4A5D4E]">Modifiers</label>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProduct.modifiers.map((mod) => {
                      const isSelected = selectedModifiers.includes(mod);
                      return (
                        <button
                          key={mod}
                          onClick={() => {
                            if (isSelected) {
                              setSelectedModifiers((prev) => prev.filter((m) => m !== mod));
                            } else {
                              setSelectedModifiers((prev) => [...prev, mod]);
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[11px] border font-bold transition-colors ${
                            isSelected
                              ? 'bg-[#4A5D4E] text-[#FDFCFB] border-[#3D4E41]'
                              : 'bg-[#F5F2F0] text-[#706860] border-[#E8E2DD] hover:text-[#2C2A26]'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '}{mod}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#E8E2DD] flex justify-end gap-2">
              <button
                onClick={() => setShowAddMenuModal(false)}
                className="px-3 py-1.5 text-xs text-[#8C847C] hover:text-[#2C2A26] font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleAddDishToTable}
                disabled={!selectedProduct}
                className="px-4 py-1.5 bg-[#4A5D4E] hover:bg-[#3D4E41] disabled:opacity-40 text-[#FDFCFB] font-bold text-xs rounded-xl shadow-sm"
              >
                Add Dish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

