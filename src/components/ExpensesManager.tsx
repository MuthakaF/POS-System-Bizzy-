import React, { useState } from 'react';
import { Receipt, Plus, DollarSign, Tag, Clock } from 'lucide-react';

export const ExpensesManager: React.FC = () => {
  const [expenses, setExpenses] = useState([
    { id: 'exp-101', category: 'Store Lease & Rent', amount: 3500.0, date: '2026-07-01', vendor: 'Metropolitan Commercial Realty', notes: 'Monthly store front rent' },
    { id: 'exp-102', category: 'Utilities & Power', amount: 420.5, date: '2026-07-05', vendor: 'City Energy Co.', notes: 'High efficiency AC and lighting' },
    { id: 'exp-103', category: 'Courier & Last Mile', amount: 210.0, date: '2026-07-12', vendor: 'SpeedyDispatch Courier', notes: 'Fuel surcharges for local deliveries' },
  ]);

  const [category, setCategory] = useState('Store Rent & Utilities');
  const [amount, setAmount] = useState('150');
  const [vendor, setVendor] = useState('Office Depot');
  const [notes, setNotes] = useState('Receipt paper rolls for thermal printers');

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const newExp = {
      id: `exp-${Date.now()}`,
      category,
      amount: parseFloat(amount) || 0,
      date: new Date().toISOString().split('T')[0],
      vendor,
      notes,
    };
    setExpenses((prev) => [newExp, ...prev]);
    setAmount('150');
    alert('Operational expense recorded in store ledger.');
  };

  const totalExpenses = expenses.reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Store Expenses</h2>
            <p className="text-xs text-[#8C847C]">
              Operational expenses & vendor outgoings
            </p>
          </div>
        </div>

        <div className="text-right">
          <div className="text-[10px] text-[#8C847C] uppercase font-bold">Total Logged</div>
          <div className="text-lg font-black text-rose-700 font-mono">${totalExpenses.toFixed(2)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form onSubmit={handleAddExpense} className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
          <h3 className="font-bold text-[#2C2A26] text-base border-b border-[#E8E2DD] pb-2">Record Store Expense</h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-[#706860] font-semibold mb-1">Expense Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 text-[#2C2A26]"
              />
            </div>

            <div>
              <label className="block text-[#706860] font-semibold mb-1">Amount ($)</label>
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#2C2A26]"
              />
            </div>

            <div>
              <label className="block text-[#706860] font-semibold mb-1">Vendor / Payee</label>
              <input
                type="text"
                value={vendor}
                onChange={(e) => setVendor(e.target.value)}
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 text-[#2C2A26]"
              />
            </div>

            <div>
              <label className="block text-[#706860] font-semibold mb-1">Description / Notes</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 text-[#2C2A26]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold rounded-xl shadow-sm transition-all"
            >
              Log Expense
            </button>
          </div>
        </form>

        <div className="lg:col-span-2 bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
          <h3 className="font-bold text-[#2C2A26] text-base">Expense Audit Ledger</h3>

          <div className="space-y-2">
            {expenses.map((exp) => (
              <div key={exp.id} className="p-3.5 bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#2C2A26]">{exp.category}</span>
                    <span className="text-[10px] text-[#8C847C] font-mono">{exp.date}</span>
                  </div>
                  <p className="text-[#706860] mt-0.5">{exp.vendor} — {exp.notes}</p>
                </div>

                <div className="font-mono font-bold text-rose-700 text-sm">
                  -${exp.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
