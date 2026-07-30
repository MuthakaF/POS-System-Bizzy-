import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { getRolePermissions } from '../utils/permissions';
import { BizzyLogo } from './BizzyLogo';
import {
  Store,
  Building2,
  Wifi,
  WifiOff,
  User,
  Shield,
  Bot,
  RefreshCw,
  QrCode,
  Printer,
  CreditCard,
  Vault,
  Clock,
  KeyRound,
  Sparkles,
  Layers,
  ChevronDown,
  LogOut,
} from 'lucide-react';

interface HeaderProps {
  onToggleAIPilot: () => void;
  onOpenHardwareModal: () => void;
  onOpenClockModal: () => void;
  onOpenRoleModal: () => void;
  onOpenOnboardingModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleAIPilot,
  onOpenHardwareModal,
  onOpenClockModal,
  onOpenRoleModal,
  onOpenOnboardingModal,
}) => {
  const {
    appMode,
    setAppMode,
    activeEnterprise,
    setActiveEnterprise,
    enterprises,
    currentUser,
    isOffline,
    setIsOffline,
    offlineSyncQueue,
    triggerManualSync,
    hardwareDevices,
    cashShift,
    logout,
  } = useBCOS();

  const [showEntDropdown, setShowEntDropdown] = useState(false);

  const connectedDevicesCount = hardwareDevices.filter((h) => h.status === 'connected').length;
  const permissions = getRolePermissions(currentUser.role);
  const isSuperadmin = currentUser.role === 'platform_superadmin';

  return (
    <header className="bg-[#F5F2F0] border-b border-[#E8E2DD] text-[#3C3833] px-4 py-2.5 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left: App Brand & Workspace Selector */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <BizzyLogo variant="header" />
            <div className="flex items-center gap-1.5 pl-1 border-l border-[#D6D0C9]">
              <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-[#E8E2DD] text-[#4A5D4E] border border-[#D6D0C9] uppercase">
                {currentUser.role.replace('enterprise_', '').replace('platform_', '').toUpperCase()}
              </span>
              {activeEnterprise && (
                <span className="text-xs font-semibold text-[#706860]">
                  • {activeEnterprise.name}
                </span>
              )}
            </div>
          </div>

          <div className="h-6 w-px bg-[#E8E2DD] hidden md:block" />

          {/* Mode Badge & Enterprise Picker */}
          {isSuperadmin && (
            <div className="relative">
              <div className="flex items-center bg-[#E8E2DD] rounded-lg p-1 border border-[#D6D0C9]">
                <button
                  onClick={() => setAppMode('platform')}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                    appMode === 'platform'
                      ? 'bg-[#4A5D4E] text-[#FDFCFB] shadow-sm'
                      : 'text-[#706860] hover:text-[#2C2A26]'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  Platform
                </button>
                <button
                  onClick={() => {
                    setAppMode('enterprise');
                    if (!activeEnterprise && enterprises.length > 0) {
                      setActiveEnterprise(enterprises[0]);
                    }
                  }}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                    appMode === 'enterprise'
                      ? 'bg-[#4A5D4E] text-[#FDFCFB] shadow-sm'
                      : 'text-[#706860] hover:text-[#2C2A26]'
                  }`}
                >
                  <Store className="w-3.5 h-3.5" />
                  Enterprise
                </button>
              </div>
            </div>
          )}

          {appMode === 'enterprise' && (
            <div className="relative">
              <button
                onClick={() => setShowEntDropdown(!showEntDropdown)}
                className="flex items-center gap-2 bg-[#FDFCFB] hover:bg-[#EBE7E4] text-xs px-3 py-1.5 rounded-lg border border-[#E8E2DD] transition-colors text-[#2C2A26] font-medium"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
                <span className="max-w-[140px] truncate">
                  {activeEnterprise ? activeEnterprise.name : 'Select Enterprise'}
                </span>
                {isSuperadmin && <ChevronDown className="w-3.5 h-3.5 text-[#8C847C]" />}
              </button>

              {showEntDropdown && isSuperadmin && (
                <div className="absolute left-0 mt-1 w-64 bg-[#FDFCFB] border border-[#E8E2DD] rounded-xl shadow-xl z-50 p-1.5 text-xs">
                  <div className="px-2 py-1 text-[10px] font-bold text-[#8C847C] uppercase tracking-wider">
                    Registered Enterprises
                  </div>
                  {enterprises.map((ent) => (
                    <button
                      key={ent.id}
                      onClick={() => {
                        setActiveEnterprise(ent);
                        setShowEntDropdown(false);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between transition-colors ${
                        activeEnterprise?.id === ent.id
                          ? 'bg-[#E8E2DD] text-[#4A5D4E] font-bold'
                          : 'text-[#3C3833] hover:bg-[#F5F2F0]'
                      }`}
                    >
                      <div>
                        <div>{ent.name}</div>
                        <div className="text-[10px] text-[#8C847C] capitalize">{ent.category} • {ent.industry}</div>
                      </div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#F5F2F0] text-[#706860] uppercase font-mono border border-[#E8E2DD]">
                        {ent.code}
                      </span>
                    </button>
                  ))}
                  <div className="border-t border-[#E8E2DD] my-1" />
                  <button
                    onClick={() => {
                      setShowEntDropdown(false);
                      onOpenOnboardingModal();
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-[#4A5D4E] hover:bg-[#F5F2F0] flex items-center gap-2 font-bold"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    + Onboard New Enterprise
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Controls: Offline Sync, Hardware, Timeclock, Role & AI */}
        <div className="flex items-center gap-2 flex-wrap justify-end w-full md:w-auto text-xs">
          {/* Offline / Cloud Status Pill */}
          <div className="flex items-center gap-1.5 bg-[#FDFCFB] px-2.5 py-1 rounded-lg border border-[#E8E2DD]">
            <button
              onClick={() => setIsOffline(!isOffline)}
              className={`flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-tight transition-colors ${
                isOffline ? 'text-amber-700' : 'text-emerald-700'
              }`}
              title="Click to toggle simulated offline/online state"
            >
              {isOffline ? (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                  <span>OFFLINE</span>
                </>
              ) : (
                <>
                  <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                  <span>SYNCED</span>
                </>
              )}
            </button>

            {offlineSyncQueue.length > 0 && (
              <button
                onClick={triggerManualSync}
                className="flex items-center gap-1 bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded border border-amber-300 font-mono text-[10px]"
              >
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>{offlineSyncQueue.length} Pending</span>
              </button>
            )}
          </div>

          {/* Hardware Diagnostics Indicator */}
          <button
            onClick={onOpenHardwareModal}
            className="flex items-center gap-1.5 bg-[#FDFCFB] hover:bg-[#EBE7E4] px-2.5 py-1 rounded-lg border border-[#E8E2DD] text-[#3C3833] font-medium transition-colors"
            title="Hardware Manager & Diagnostic Ping"
          >
            <QrCode className="w-3.5 h-3.5 text-[#4A5D4E]" />
            <Printer className="w-3.5 h-3.5 text-[#4A5D4E]" />
            <Vault className="w-3.5 h-3.5 text-[#4A5D4E]" />
            <CreditCard className="w-3.5 h-3.5 text-[#4A5D4E]" />
            <span className="bg-[#E8E2DD] text-[#4A5D4E] text-[10px] px-1 py-0.2 rounded font-mono font-bold">
              {connectedDevicesCount}/4
            </span>
          </button>

          {/* Timeclock & Shift Status */}
          <button
            onClick={onOpenClockModal}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-bold text-xs transition-colors ${
              currentUser.shiftStatus === 'clocked_in'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{currentUser.shiftStatus === 'clocked_in' ? 'Clocked In' : 'Clocked Out'}</span>
          </button>

          {/* Role Switcher Pill */}
          <button
            onClick={onOpenRoleModal}
            className="flex items-center gap-1.5 bg-[#FDFCFB] hover:bg-[#EBE7E4] px-2.5 py-1 rounded-lg border border-[#E8E2DD] text-[#2C2A26] font-medium transition-colors"
            title="Switch User Role to test Zero Trust RBAC"
          >
            <Shield className="w-3.5 h-3.5 text-[#4A5D4E]" />
            <span className="font-bold text-[#2C2A26]">{currentUser.name.split(' ')[0]}</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#E8E2DD] text-[#706860] border border-[#D6D0C9] uppercase font-mono">
              {currentUser.role.replace('enterprise_', '').replace('platform_', '')}
            </span>
          </button>

          {/* Bizzy AI Co-Pilot Button */}
          <button
            onClick={onToggleAIPilot}
            className="flex items-center gap-1.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] px-3 py-1 rounded-lg font-bold shadow-sm transition-all border border-[#3D4E41]"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>Bizzy AI</span>
          </button>

          {/* Sign Out / Exit to Login Button */}
          <button
            onClick={logout}
            className="flex items-center gap-1.5 bg-[#FDFCFB] hover:bg-rose-50 text-[#706860] hover:text-rose-800 px-2.5 py-1 rounded-lg border border-[#E8E2DD] hover:border-rose-200 font-bold text-xs transition-colors"
            title="Sign out of Platform"
          >
            <LogOut className="w-3.5 h-3.5 text-rose-600" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
};
