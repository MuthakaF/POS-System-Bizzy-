import React from 'react';
import { useBCOS } from '../context/BCOSContext';
import { QrCode, Printer, Vault, CreditCard, Wifi, CheckCircle2, AlertTriangle } from 'lucide-react';

export const HardwareDiagnostics: React.FC = () => {
  const { hardwareDevices } = useBCOS();

  const handleTestPing = (deviceName: string) => {
    alert(`Testing hardware link for [${deviceName}]... Diagnostics Signal Received: 0ms LATENCY OK.`);
  };

  const handleKickDrawer = () => {
    alert('Pulse command sent to Solenoid Port -> Cash Drawer Kicked Open!');
  };

  const handlePrintTestReceipt = () => {
    alert('Test pattern command sent to Thermal Printer ESC/POS driver!');
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      {/* Header */}
      <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Hardware Diagnostics</h2>
            <p className="text-xs text-[#8C847C]">
              Printers, barcode scanners, drawers & terminals
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleKickDrawer}
            className="bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#3C3833] border border-[#E8E2DD] font-bold text-xs px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5"
          >
            <Vault className="w-3.5 h-3.5 text-amber-600" />
            <span>Kick Drawer</span>
          </button>

          <button
            onClick={handlePrintTestReceipt}
            className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-3.5 py-2 rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Test Print</span>
          </button>
        </div>
      </div>

      {/* Device Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {hardwareDevices.map((dev) => (
          <div
            key={dev.id}
            className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm hover:border-[#4A5D4E] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#8C847C]">{dev.connectionType}</span>
                  <h3 className="text-base font-bold text-[#2C2A26] leading-tight">{dev.name}</h3>
                </div>

                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                    dev.status === 'connected'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {dev.status}
                </span>
              </div>

              <div className="space-y-1 mt-3 text-xs text-[#706860] font-mono">
                <div>Model: <span className="text-[#2C2A26] font-bold">{dev.model}</span></div>
                <div>Port: <span className="text-[#2C2A26] font-bold">{dev.port}</span></div>
              </div>
            </div>

            <button
              onClick={() => handleTestPing(dev.name)}
              className="w-full py-2 bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#3C3833] rounded-xl text-xs font-bold transition-all border border-[#E8E2DD] flex items-center justify-center gap-1.5"
            >
              <Wifi className="w-3.5 h-3.5 text-[#4A5D4E]" />
              <span>Ping Device</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
