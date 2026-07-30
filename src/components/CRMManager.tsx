import React from 'react';
import { useBCOS } from '../context/BCOSContext';
import { Users, Award, CreditCard, Mail, Phone, ShoppingBag } from 'lucide-react';

export const CRMManager: React.FC = () => {
  const { customers } = useBCOS();

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Customer Loyalty & CRM</h2>
            <p className="text-xs text-[#8C847C]">
              Customer profiles, reward points & store credits
            </p>
          </div>
        </div>

        <span className="text-xs font-mono font-bold text-[#4A5D4E]">{customers.length} Accounts</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map((c) => (
          <div key={c.id} className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-base text-[#2C2A26]">{c.name}</h3>
                <div className="text-xs text-[#8C847C] flex items-center gap-1 mt-0.5 font-mono">
                  <Mail className="w-3 h-3 text-[#8C847C]" /> {c.email}
                </div>
              </div>

              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                VIP
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-[#E8E2DD]">
              <div className="bg-[#F5F2F0] p-2.5 rounded-xl border border-[#E8E2DD]">
                <div className="text-[#8C847C] text-[10px] uppercase font-sans font-bold">Loyalty Points</div>
                <div className="text-base font-bold text-[#4A5D4E] flex items-center gap-1 mt-0.5">
                  <Award className="w-4 h-4 text-amber-600" />
                  {c.loyaltyPoints} pts
                </div>
              </div>

              <div className="bg-[#F5F2F0] p-2.5 rounded-xl border border-[#E8E2DD]">
                <div className="text-[#8C847C] text-[10px] uppercase font-sans font-bold">Store Credit</div>
                <div className="text-base font-bold text-[#2C2A26] flex items-center gap-1 mt-0.5">
                  <CreditCard className="w-4 h-4 text-[#4A5D4E]" />
                  ${c.storeCredit.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
