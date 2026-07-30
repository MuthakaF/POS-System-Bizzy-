import React from 'react';
import { useBCOS } from '../context/BCOSContext';
import {
  Sunrise,
  CheckCircle2,
  Clock,
  QrCode,
  DollarSign,
  ShoppingCart,
  BarChart3,
  Moon,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';

interface DayLifecycleBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const DayLifecycleBar: React.FC<DayLifecycleBarProps> = ({ activeTab, setActiveTab }) => {
  const { cashShift, hardwareDevices, currentUser } = useBCOS();

  const isShiftOpen = cashShift.status === 'open';
  const isHardwareReady = hardwareDevices.every((h) => h.status === 'connected');
  const isStaffClockedIn = currentUser.shiftStatus === 'clocked_in';

  const stages = [
    {
      id: 'open_shift',
      title: '1. Store Open & Float',
      subtitle: isShiftOpen ? `Float: $${cashShift.openingFloat}` : 'Shift Closed',
      icon: Sunrise,
      tab: 'cash',
      completed: isShiftOpen,
    },
    {
      id: 'hardware',
      title: '2. Hardware Check',
      subtitle: isHardwareReady ? 'All Devices Online' : 'Review Devices',
      icon: QrCode,
      tab: 'hardware',
      completed: isHardwareReady,
    },
    {
      id: 'pos_trading',
      title: '3. Trading Operations',
      subtitle: isStaffClockedIn ? 'POS / Orders Active' : 'Staff Clock-in Req.',
      icon: ShoppingCart,
      tab: 'pos',
      completed: isStaffClockedIn && isShiftOpen,
    },
    {
      id: 'reconciliation',
      title: '4. Shift Z-Report',
      subtitle: cashShift.closingCashActual !== null ? 'Reconciled' : 'End-of-Day Audit',
      icon: BarChart3,
      tab: 'cash',
      completed: cashShift.status === 'closed',
    },
    {
      id: 'close_store',
      title: '5. Store Sign-off',
      subtitle: 'Manager Audit Log',
      icon: Moon,
      tab: 'audit',
      completed: cashShift.status === 'closed',
    },
  ];

  return (
    <div className="bg-[#F5F2F0] border-b border-[#E8E2DD] px-4 py-2 text-xs text-[#3C3833]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 overflow-x-auto py-1 no-scrollbar">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#8C847C] uppercase tracking-wider shrink-0 pr-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#4A5D4E]" />
          <span>Daily Workflow:</span>
        </div>

        <div className="flex items-center gap-2 min-w-max">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isCurrentTab = activeTab === stage.tab;

            return (
              <React.Fragment key={stage.id}>
                <button
                  onClick={() => setActiveTab(stage.tab)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all ${
                    stage.completed
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : isCurrentTab
                      ? 'bg-[#4A5D4E] border-[#3D4E41] text-[#FDFCFB] shadow-sm'
                      : 'bg-[#FDFCFB] border-[#E8E2DD] text-[#706860] hover:text-[#2C2A26] hover:bg-[#EBE7E4]'
                  }`}
                >
                  <div
                    className={`p-1 rounded-md ${
                      stage.completed
                        ? 'bg-emerald-100 text-emerald-700'
                        : isCurrentTab
                        ? 'bg-[#3D4E41] text-[#FDFCFB]'
                        : 'bg-[#E8E2DD] text-[#5A544E]'
                    }`}
                  >
                    {stage.completed ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" /> : <Icon className="w-3.5 h-3.5" />}
                  </div>

                  <div className="text-left">
                    <div className="font-bold text-[11px] leading-tight">{stage.title}</div>
                    <div className="text-[10px] opacity-80 font-mono">{stage.subtitle}</div>
                  </div>
                </button>

                {idx < stages.length - 1 && <ChevronRight className="w-3.5 h-3.5 text-[#8C847C] shrink-0" />}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
