import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { DeliveryOrder } from '../types/bcos';
import {
  Truck,
  MapPin,
  Phone,
  Clock,
  User,
  CheckCircle2,
  Navigation,
  Plus,
  X,
  Sparkles,
} from 'lucide-react';

export const DeliveryDispatch: React.FC = () => {
  const { deliveries, updateDeliveryStatus } = useBCOS();
  const [selectedDelivery, setSelectedDelivery] = useState<DeliveryOrder | null>(deliveries[0] || null);

  const drivers = ['Dave Miller (Courier #12)', 'Elena Rostova (Courier #05)', 'Marcus Vance (Courier #08)'];

  const getStatusPill = (status: DeliveryOrder['deliveryStatus']) => {
    switch (status) {
      case 'unassigned':
        return 'bg-[#F5F2F0] text-[#706860] border-[#E8E2DD]';
      case 'preparing':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'dispatched':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'out_for_delivery':
        return 'bg-[#4A5D4E]/10 text-[#4A5D4E] border-[#4A5D4E]/30 animate-pulse font-bold';
      case 'delivered':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      {/* Header */}
      <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Delivery & Last-Mile Dispatch</h2>
            <p className="text-xs text-[#8C847C]">
              Courier route assignment, stage tracking & delivery receipts
            </p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs font-mono text-[#4A5D4E] font-bold">{deliveries.length} Deliveries Queued</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Delivery Order List */}
        <div className="space-y-3">
          <h3 className="font-bold text-xs uppercase tracking-wider text-[#706860]">Active Delivery Orders</h3>
          <div className="space-y-3">
            {deliveries.map((deliv) => {
              const isSelected = selectedDelivery?.id === deliv.id;

              return (
                <div
                  key={deliv.id}
                  onClick={() => setSelectedDelivery(deliv)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-white border-[#4A5D4E] shadow-sm ring-1 ring-[#4A5D4E]'
                      : 'bg-white border-[#E8E2DD] hover:border-[#4A5D4E]'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#8C847C]">{deliv.id}</span>
                      <h4 className="font-bold text-sm text-[#2C2A26]">{deliv.customerName}</h4>
                    </div>

                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize ${getStatusPill(
                        deliv.deliveryStatus
                      )}`}
                    >
                      {deliv.deliveryStatus.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="mt-2 space-y-1 text-xs text-[#706860]">
                    <div className="flex items-center gap-1.5 truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#4A5D4E] shrink-0" />
                      <span className="truncate">{deliv.address}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-1">
                      <span className="text-[#3C3833] font-semibold">{deliv.driverName || 'No Driver'}</span>
                      <span className="font-bold text-[#4A5D4E] font-mono">${deliv.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Order Route & Dispatch Control */}
        {selectedDelivery ? (
          <div className="lg:col-span-2 bg-white border border-[#E8E2DD] rounded-2xl p-6 space-y-6 shadow-sm">
            <div className="flex items-start justify-between border-b border-[#E8E2DD] pb-4">
              <div>
                <span className="text-xs font-mono text-[#4A5D4E] font-bold">{selectedDelivery.id}</span>
                <h3 className="text-xl font-extrabold text-[#2C2A26]">{selectedDelivery.customerName}</h3>
                <p className="text-xs text-[#8C847C] flex items-center gap-1 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-[#8C847C]" />
                  {selectedDelivery.customerPhone}
                </p>
              </div>

              <div className="text-right">
                <div className="text-xs text-[#8C847C]">Estimated ETA</div>
                <div className="text-2xl font-black text-[#2C2A26] font-mono">
                  {selectedDelivery.etaMinutes} mins
                </div>
              </div>
            </div>

            {/* Address & Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#F5F2F0] p-4 rounded-xl border border-[#E8E2DD] space-y-2">
                <span className="text-[#8C847C] font-semibold uppercase text-[10px]">Delivery Address</span>
                <p className="text-[#2C2A26] font-medium">{selectedDelivery.address}</p>
              </div>

              <div className="bg-[#F5F2F0] p-4 rounded-xl border border-[#E8E2DD] space-y-2">
                <span className="text-[#8C847C] font-semibold uppercase text-[10px]">Assigned Driver</span>
                <select
                  value={selectedDelivery.driverName || ''}
                  onChange={(e) => updateDeliveryStatus(selectedDelivery.id, selectedDelivery.deliveryStatus, e.target.value)}
                  className="w-full bg-white border border-[#E8E2DD] rounded-lg px-3 py-1.5 text-xs text-[#2C2A26] focus:outline-none"
                >
                  <option value="">Assign Driver...</option>
                  {drivers.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Stage Progress Bar */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#2C2A26]">Update Delivery Stage</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {(['preparing', 'dispatched', 'out_for_delivery', 'delivered'] as const).map((stage) => {
                  const isActive = selectedDelivery.deliveryStatus === stage;

                  return (
                    <button
                      key={stage}
                      onClick={() => updateDeliveryStatus(selectedDelivery.id, stage)}
                      className={`p-2.5 rounded-xl border font-bold capitalize transition-all ${
                        isActive
                          ? 'bg-[#4A5D4E] text-[#FDFCFB] border-[#3D4E41] shadow-sm'
                          : 'bg-[#F5F2F0] text-[#706860] border-[#E8E2DD] hover:text-[#2C2A26]'
                      }`}
                    >
                      {stage.replace('_', ' ')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Live Route Map Box */}
            <div className="bg-[#F5F2F0] border border-[#E8E2DD] rounded-2xl p-6 text-center space-y-3 relative overflow-hidden">
              <Navigation className="w-8 h-8 text-[#4A5D4E] mx-auto animate-bounce" />
              <div>
                <h4 className="font-bold text-[#2C2A26] text-sm">Live GPS Delivery Tracking</h4>
                <p className="text-xs text-[#8C847C] max-w-sm mx-auto mt-1">
                  Courier route optimized via Last-Mile Telemetry. Route progress synced to customer SMS updates.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-2 bg-white border border-[#E8E2DD] rounded-2xl p-12 text-center text-[#8C847C]">
            Select a delivery order to view route dispatch details.
          </div>
        )}
      </div>
    </div>
  );
};
