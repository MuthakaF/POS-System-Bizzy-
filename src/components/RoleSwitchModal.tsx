import React from 'react';
import { useBCOS } from '../context/BCOSContext';
import { EnterpriseRole, PlatformRole } from '../types/bcos';
import { Shield, Check, X, UserCheck, ShieldAlert, BadgeCheck } from 'lucide-react';

interface RoleSwitchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoleSwitchModal: React.FC<RoleSwitchModalProps> = ({ isOpen, onClose }) => {
  const { currentUser, switchUserRole } = useBCOS();

  if (!isOpen) return null;

  const roleOptions: {
    role: PlatformRole | EnterpriseRole;
    title: string;
    subtitle: string;
    permissionsSummary: string[];
    color: string;
  }[] = [
    {
      role: 'enterprise_admin',
      title: 'Enterprise Owner / Admin',
      subtitle: 'Highest authority in business account workspace',
      permissionsSummary: [
        'Full configuration, finances, inventory strategy & pricing',
        'Staff creation, salaries, role permissions & audit trail',
        'View buying cost prices & profit margins',
        'Approve refunds above limits & cancel transactions',
      ],
      color: 'border-emerald-500 bg-emerald-50/50 text-emerald-950',
    },
    {
      role: 'enterprise_manager',
      title: 'Store Manager',
      subtitle: 'Daily operational supervisor',
      permissionsSummary: [
        'Oversee daily register transactions & shift workflow',
        'View inventory catalog & timeclock attendance',
        'Hides buying cost prices & enterprise financial profit margins',
        'Restricted from changing employee salaries or store setup',
      ],
      color: 'border-blue-500 bg-blue-50/50 text-blue-950',
    },
    {
      role: 'enterprise_supply_manager',
      title: 'Supply Manager',
      subtitle: 'Inventory, purchasing & supplier procurement',
      permissionsSummary: [
        'Access to Inventory, Purchasing PO, and Suppliers',
        'Issue purchase orders & receive stock shipments',
        'Strictly zero money handling or POS register access',
        'Hides sales dashboard & customer payments',
      ],
      color: 'border-amber-500 bg-amber-50/50 text-amber-950',
    },
    {
      role: 'enterprise_cashier',
      title: 'Salesperson / Cashier',
      subtitle: 'Frontline POS register operator',
      permissionsSummary: [
        'Dedicated to POS Checkout & Cash Drawer register',
        'Process sales, print receipts, apply customer discounts',
        'No access to buying costs, POs, or employee management',
        'Dynamic UI constructs strictly POS controls',
      ],
      color: 'border-purple-500 bg-purple-50/50 text-purple-950',
    },
    {
      role: 'platform_superadmin',
      title: 'Bizzy Platform Superadmin',
      subtitle: 'Cross-tenant enterprise system operator',
      permissionsSummary: [
        'Multi-tenant workspace switcher & onboarding wizard',
        'Platform revenue analytics & enterprise provisioning',
        'Full system override & global security audit',
      ],
      color: 'border-[#4A5D4E] bg-[#F5F2F0] text-[#2C2A26]',
    },
  ];

  const handleSelectRole = (role: PlatformRole | EnterpriseRole) => {
    switchUserRole(role);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E8E2DD] rounded-2xl w-full max-w-2xl p-6 text-[#3C3833] shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-[#E8E2DD] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#2C2A26]">Bizzy Enterprise Role Switcher</h3>
              <p className="text-xs text-[#8C847C]">
                Dynamically transform UI layout & permission rules in real-time
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-1 text-[#8C847C] hover:text-[#2C2A26]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {roleOptions
            .filter((opt) => opt.role !== 'platform_superadmin' || currentUser.role === 'platform_superadmin')
            .map((opt) => {
              const isActive = currentUser.role === opt.role;

            return (
              <div
                key={opt.role}
                onClick={() => handleSelectRole(opt.role)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-3 ${
                  isActive
                    ? `${opt.color} ring-2 ring-[#4A5D4E]/30 shadow-md`
                    : 'border-[#E8E2DD] bg-[#FDFCFB] hover:bg-[#F5F2F0]'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#2C2A26]">{opt.title}</span>
                    {isActive && (
                      <span className="bg-[#4A5D4E] text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
                        <BadgeCheck className="w-3 h-3" /> ACTIVE ROLE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#706860] font-medium">{opt.subtitle}</p>

                  <ul className="pt-1.5 space-y-1">
                    {opt.permissionsSummary.map((item, idx) => (
                      <li key={idx} className="text-[11px] text-[#8C847C] flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-[#4A5D4E] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectRole(opt.role);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                    isActive
                      ? 'bg-[#4A5D4E] text-white shadow-sm'
                      : 'bg-white text-[#3C3833] border border-[#E8E2DD] hover:bg-[#EBE7E4]'
                  }`}
                >
                  {isActive ? 'Current View' : 'Switch View'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#E8E2DD] text-[11px] text-[#8C847C] flex items-center justify-between">
          <span>Active User: <strong className="text-[#2C2A26]">{currentUser.name}</strong></span>
          <span>Zero-Trust Security Enforcement Active</span>
        </div>
      </div>
    </div>
  );
};
