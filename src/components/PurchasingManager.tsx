import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { getRolePermissions } from '../utils/permissions';
import { Truck, Plus, CheckCircle2, Clock, FileText, Send, PackageCheck, Lock } from 'lucide-react';

export const PurchasingManager: React.FC = () => {
  const { suppliers, purchaseOrders, createPurchaseOrder, receivePurchaseOrder, currentUser } = useBCOS();
  const permissions = getRolePermissions(currentUser.role);

  const [selectedSupplierId, setSelectedSupplierId] = useState(suppliers[0]?.id || '');
  const [poProductName, setPoProductName] = useState('AirPods Pro (2nd Gen) USB-C');
  const [poQty, setPoQty] = useState(15);
  const [poUnitCost, setPoUnitCost] = useState(190.0);

  const handleCreatePO = (e: React.FormEvent) => {
    e.preventDefault();
    createPurchaseOrder(selectedSupplierId, [{ productName: poProductName, quantity: poQty, unitCost: poUnitCost }]);
    alert('Purchase Order created and dispatched to supplier!');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      {/* Header */}
      <div className="bg-white border border-[#E8E2DD] p-5 rounded-2xl shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Purchase Orders & Logistics</h2>
            <p className="text-xs text-[#8C847C]">
              Supplier directory, reorder pipeline & stock intake
            </p>
          </div>
        </div>

        <span className="text-xs font-mono font-bold text-[#4A5D4E]">{purchaseOrders.length} POs Logged</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create PO Form */}
        <form onSubmit={handleCreatePO} className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-[#E8E2DD] pb-3">
            <Send className="w-4 h-4 text-[#4A5D4E]" />
            <h3 className="font-bold text-[#2C2A26] text-base">Issue Purchase Order</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-[#706860] font-bold mb-1">Select Vendor</label>
              <select
                value={selectedSupplierId}
                onChange={(e) => setSelectedSupplierId(e.target.value)}
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 text-[#2C2A26]"
              >
                {suppliers.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} ({s.category})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[#706860] font-bold mb-1">Product Item</label>
              <input
                type="text"
                value={poProductName}
                onChange={(e) => setPoProductName(e.target.value)}
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 text-[#2C2A26]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[#706860] font-bold mb-1">Order Quantity</label>
                <input
                  type="number"
                  value={poQty}
                  onChange={(e) => setPoQty(parseInt(e.target.value) || 1)}
                  className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#2C2A26]"
                />
              </div>

              <div>
                <label className="block text-[#706860] font-bold mb-1">Unit Cost ($)</label>
                {permissions.canViewBuyingCosts ? (
                  <input
                    type="number"
                    step="0.01"
                    value={poUnitCost}
                    onChange={(e) => setPoUnitCost(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#2C2A26]"
                  />
                ) : (
                  <div className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#8C847C] flex items-center justify-between">
                    <span>Confidential</span>
                    <Lock className="w-3 h-3 text-amber-700" />
                  </div>
                )}
              </div>
            </div>

            {permissions.canViewBuyingCosts ? (
              <div className="p-3 bg-[#F5F2F0] rounded-xl border border-[#E8E2DD] flex justify-between font-mono font-bold">
                <span>Total PO Value:</span>
                <span className="text-[#4A5D4E]">${(poQty * poUnitCost).toFixed(2)}</span>
              </div>
            ) : (
              <div className="p-3 bg-[#F5F2F0] rounded-xl border border-[#E8E2DD] text-[11px] text-[#706860]">
                Financial valuation calculated at Admin settlement.
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold rounded-xl shadow-sm transition-all"
            >
              Dispatch Purchase Order
            </button>
          </div>
        </form>

        {/* PO Pipeline List */}
        <div className="lg:col-span-2 bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
          <h3 className="font-bold text-[#2C2A26] text-base">Purchase Order Pipeline</h3>

          <div className="space-y-3">
            {purchaseOrders.map((po) => (
              <div
                key={po.id}
                className="p-4 bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#4A5D4E]">{po.poNumber}</span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-white text-[#3C3833] border border-[#E8E2DD]">
                      {po.status}
                    </span>
                  </div>
                  <h4 className="font-bold text-[#2C2A26] text-sm mt-1">{po.supplierName}</h4>
                  <p className="text-xs text-[#706860]">
                    {po.items.map((i) => `${i.quantity}x ${i.productName}`).join(', ')}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {permissions.canViewBuyingCosts ? (
                    <span className="text-sm font-extrabold text-[#2C2A26] font-mono">${po.totalAmount.toFixed(2)}</span>
                  ) : (
                    <span className="text-xs font-mono font-bold text-[#8C847C] bg-white px-2 py-1 rounded border border-[#E8E2DD]">
                      Qty: {po.items.reduce((sum, i) => sum + i.quantity, 0)} items
                    </span>
                  )}

                  {po.status !== 'received' ? (
                    <button
                      onClick={() => receivePurchaseOrder(po.id)}
                      className="px-3 py-1.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-sm"
                    >
                      <PackageCheck className="w-3.5 h-3.5" />
                      Receive & Restock
                    </button>
                  ) : (
                    <span className="text-xs text-emerald-800 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" /> Restocked
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
