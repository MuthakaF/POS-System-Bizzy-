import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { Vault, DollarSign, ArrowDownRight, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export const CashDrawerManager: React.FC = () => {
  const { cashShift, recordCashDrop, closeCashShift, currentUser } = useBCOS();

  const [cashDropAmount, setCashDropAmount] = useState<string>('100');
  const [actualClosingCash, setActualClosingCash] = useState<string>('585.50');
  const [showZReport, setShowZReport] = useState<boolean>(false);

  const handleCashDrop = () => {
    const amt = parseFloat(cashDropAmount);
    if (amt > 0) {
      recordCashDrop(amt);
      setCashDropAmount('100');
      alert(`Safe Cash Drop of $${amt.toFixed(2)} recorded successfully.`);
    }
  };

  const handleShiftClose = () => {
    const actual = parseFloat(actualClosingCash || '0');
    closeCashShift(actual);
    setShowZReport(true);
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      {/* Header */}
      <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <Vault className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Cash Drawer & Shift</h2>
            <p className="text-xs text-[#8C847C]">
              Opening float, safe drops & shift reconciliation
            </p>
          </div>
        </div>

        <span
          className={`text-xs font-mono font-bold px-3 py-1 rounded-full border uppercase ${
            cashShift.status === 'open'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-rose-50 text-rose-800 border-rose-200'
          }`}
        >
          Shift {cashShift.status}
        </span>
      </div>

      {/* Shift Balance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
          <span className="text-xs text-[#8C847C] font-semibold">Opening Cash Float</span>
          <div className="text-2xl font-black text-[#2C2A26] font-mono">${cashShift.openingFloat.toFixed(2)}</div>
          <p className="text-[10px] text-[#706860]">Verified at {new Date(cashShift.openedAt).toLocaleTimeString()}</p>
        </div>

        <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
          <span className="text-xs text-[#8C847C] font-semibold">Net Cash Sales</span>
          <div className="text-2xl font-black text-[#4A5D4E] font-mono">${cashShift.cashSales.toFixed(2)}</div>
          <p className="text-[10px] text-[#706860]">Card Sales: ${cashShift.cardSales.toFixed(2)}</p>
        </div>

        <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
          <span className="text-xs text-[#8C847C] font-semibold">Safe Cash Drops</span>
          <div className="text-2xl font-black text-amber-700 font-mono">-${cashShift.cashDrops.toFixed(2)}</div>
          <p className="text-[10px] text-[#706860]">Transferred to safe</p>
        </div>

        <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl space-y-1 shadow-sm">
          <span className="text-xs text-[#8C847C] font-semibold">Expected in Drawer</span>
          <div className="text-2xl font-black text-[#2C2A26] font-mono">${cashShift.closingCashExpected.toFixed(2)}</div>
          <p className="text-[10px] text-[#706860]">Float + Cash Sales - Drops</p>
        </div>
      </div>

      {/* Actions: Safe Cash Drop & Shift Closing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mid-day Safe Cash Drop Form */}
        <div className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-[#E8E2DD] pb-3">
            <ArrowDownRight className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-[#2C2A26] text-base">Record Safe Cash Drop</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#706860] mb-1">Amount ($)</label>
              <input
                type="number"
                value={cashDropAmount}
                onChange={(e) => setCashDropAmount(e.target.value)}
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-4 py-2.5 text-lg font-mono text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
              />
            </div>

            <button
              onClick={handleCashDrop}
              disabled={cashShift.status === 'closed'}
              className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
            >
              Confirm Drop
            </button>
          </div>
        </div>

        {/* Shift Closing & Z-Report Reconciliation */}
        <div className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-[#E8E2DD] pb-3">
            <FileText className="w-5 h-5 text-[#4A5D4E]" />
            <h3 className="font-bold text-[#2C2A26] text-base">Shift Z-Report Sign-off</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#706860] mb-1">Actual Physical Cash Count ($)</label>
              <input
                type="number"
                value={actualClosingCash}
                onChange={(e) => setActualClosingCash(e.target.value)}
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-4 py-2.5 text-lg font-mono text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
              />
            </div>

            <button
              onClick={handleShiftClose}
              disabled={cashShift.status === 'closed'}
              className="w-full py-2.5 bg-[#4A5D4E] hover:bg-[#3D4E41] disabled:opacity-40 text-[#FDFCFB] font-bold text-xs rounded-xl shadow-sm transition-all"
            >
              Close Shift
            </button>
          </div>
        </div>
      </div>

      {/* Z-Report Summary Modal */}
      {showZReport && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2DD] rounded-2xl w-full max-w-md p-6 text-[#3C3833] shadow-xl space-y-4 font-mono text-xs">
            <div className="text-center border-b border-[#E8E2DD] pb-3">
              <h3 className="font-bold text-base text-[#2C2A26]">SHIFT Z-REPORT SUMMARY</h3>
              <p className="text-[11px] text-[#8C847C]">Cashier: {currentUser.name}</p>
            </div>

            <div className="space-y-2 text-[#3C3833]">
              <div className="flex justify-between"><span>Opening Float:</span><span>${cashShift.openingFloat.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Cash Sales:</span><span>${cashShift.cashSales.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Card Sales:</span><span>${cashShift.cardSales.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Safe Drops:</span><span>-${cashShift.cashDrops.toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-[#2C2A26] pt-2 border-t border-[#E8E2DD]">
                <span>Expected Cash:</span>
                <span>${cashShift.closingCashExpected.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-[#4A5D4E]">
                <span>Actual Counted:</span>
                <span>${cashShift.closingCashActual?.toFixed(2)}</span>
              </div>
              <div className={`flex justify-between font-bold pt-2 border-t border-[#E8E2DD] ${
                cashShift.variance === 0 ? 'text-emerald-700' : 'text-rose-700'
              }`}>
                <span>Variance:</span>
                <span>${cashShift.variance.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => setShowZReport(false)}
              className="w-full bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] py-2 rounded-xl font-bold font-sans"
            >
              Close Z-Report
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
