import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { EnterpriseCategory } from '../types/bcos';
import {
  Building2,
  CheckCircle2,
  X,
  ChevronRight,
  ChevronLeft,
  Store,
  Utensils,
  Truck,
  ShoppingBag,
  Smartphone,
  Wrench,
  ShieldCheck,
  Mail,
  Copy,
  Sparkles,
} from 'lucide-react';

interface EnterpriseOnboardingWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EnterpriseOnboardingWizard: React.FC<EnterpriseOnboardingWizardProps> = ({
  isOpen,
  onClose,
}) => {
  const { createEnterpriseOnboarding, setActiveEnterprise, setAppMode } = useBCOS();

  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState<string>('Denlight Mobile');
  const [category, setCategory] = useState<EnterpriseCategory>('retail');
  const [industry, setIndustry] = useState<string>('Phones & Accessories');
  const [adminEmail, setAdminEmail] = useState<string>('admin@denlight.com');

  const [createdInviteToken, setCreatedInviteToken] = useState<string | null>(null);
  const [copiedToken, setCopiedToken] = useState<boolean>(false);

  if (!isOpen) return null;

  const categories: { id: EnterpriseCategory; label: string; icon: any; desc: string }[] = [
    {
      id: 'retail',
      label: 'Retail Workspace',
      icon: Store,
      desc: 'Fast barcode scanning, stock levels, quick receipts, returns & exchanges.',
    },
    {
      id: 'restaurant',
      label: 'Restaurant & Café',
      icon: Utensils,
      desc: 'Interactive table floorplan, KDS kitchen queue, order modifiers, wait staff.',
    },
    {
      id: 'delivery',
      label: 'Delivery & Logistics',
      icon: Truck,
      desc: 'Dispatch board, driver tracking, route simulation, fulfillment queue.',
    },
    {
      id: 'supermarket',
      label: 'Supermarket / Grocery',
      icon: ShoppingBag,
      desc: 'Bulk scanner POS, high-volume checkout, batch expiration alerts.',
    },
    {
      id: 'electronics',
      label: 'Electronics & Tech',
      icon: Smartphone,
      desc: 'Serial number tracking, device repair ticket management, warranty cards.',
    },
    {
      id: 'hardware',
      label: 'Hardware & Construction',
      icon: Wrench,
      desc: 'Dimensional stock units, contractor credit accounts, wholesale orders.',
    },
  ];

  const handleNextStep = () => {
    if (step === 3) {
      // Complete Onboarding
      const newEnt = createEnterpriseOnboarding({
        name,
        category,
        industry,
        adminEmail,
      });

      const token = `BCOS-ACTIVATE-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
      setCreatedInviteToken(token);
      setActiveEnterprise(newEnt);
      setStep(4);
    } else {
      setStep((prev) => prev + 1);
    }
  };

  const handleFinishAndSwitch = () => {
    setAppMode('enterprise');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2C2A26]/40 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto flex items-center justify-center">
      <div className="my-auto w-full max-w-2xl max-h-[90vh] bg-white border border-[#E8E2DD] text-[#3C3833] rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8E2DD] flex items-center justify-between bg-[#FDFCFB] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-[#2C2A26]">Onboard Enterprise Tenant</h2>
              <p className="text-xs text-[#8C847C]">Step {step} of 4: Provision SaaS Business Workspace</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-[#8C847C] hover:text-[#2C2A26] p-1.5 rounded-lg hover:bg-[#F5F2F0] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-4 border-b border-[#E8E2DD] text-[11px] font-semibold bg-[#F5F2F0] shrink-0">
          {['1. Identity', '2. Sector', '3. Admin', '4. Activation'].map(
            (label, i) => {
              const num = i + 1;
              const isActive = step === num;
              const isDone = step > num;

              return (
                <div
                  key={label}
                  className={`py-2.5 px-2 text-center border-r last:border-r-0 border-[#E8E2DD] transition-colors ${
                    isActive
                      ? 'bg-white text-[#4A5D4E] font-bold border-b-2 border-[#4A5D4E]'
                      : isDone
                      ? 'text-emerald-800 bg-[#FDFCFB] font-bold'
                      : 'text-[#8C847C]'
                  }`}
                >
                  {isDone ? `✓ ${label}` : label}
                </div>
              );
            }
          )}
        </div>

        {/* Modal Body - Overflow Y Auto */}
        <div className="p-6 space-y-6 flex-1 overflow-y-auto">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#706860] mb-1.5">
                  Business / Enterprise Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Denlight Mobile, ByteBite Bistro..."
                  className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-4 py-2.5 text-sm text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#706860] mb-2">
                  Select Core Commerce Operating Category
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    const selected = category === cat.id;

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all flex items-start gap-3 ${
                          selected
                            ? 'bg-[#4A5D4E]/10 border-[#4A5D4E] text-[#2C2A26] shadow-sm'
                            : 'bg-[#F5F2F0] border-[#E8E2DD] text-[#706860] hover:bg-[#EBE7E4]'
                        }`}
                      >
                        <div
                          className={`p-2 rounded-lg ${
                            selected ? 'bg-[#4A5D4E] text-[#FDFCFB]' : 'bg-white border border-[#E8E2DD] text-[#706860]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-xs text-[#2C2A26]">{cat.label}</div>
                          <div className="text-[11px] text-[#8C847C] mt-0.5 leading-snug">{cat.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#706860] mb-1.5">
                  Specific Industry Niche
                </label>
                <input
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="e.g. Phones & Accessories, Specialty Coffee, Fast Courier..."
                  className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-4 py-2.5 text-sm text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
                />
              </div>

              <div className="bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#4A5D4E]">
                  <ShieldCheck className="w-4 h-4 text-[#4A5D4E]" />
                  Default Store Fiscal Settings (Auto Configured)
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-2.5 rounded-lg border border-[#E8E2DD]">
                    <span className="text-[#8C847C]">Tax Rate:</span>
                    <span className="font-mono text-[#2C2A26] font-bold ml-2">8.50%</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-[#E8E2DD]">
                    <span className="text-[#8C847C]">Offline Mode:</span>
                    <span className="text-emerald-800 font-bold ml-2">Allowed</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#706860] mb-1.5">
                  Initial Enterprise Admin Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-3 text-[#8C847C]" />
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@enterprise.com"
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E] font-mono"
                  />
                </div>
                <p className="text-[11px] text-[#8C847C] mt-1">
                  An activation invitation token will be generated for this administrator.
                </p>
              </div>
            </div>
          )}

          {step === 4 && createdInviteToken && (
            <div className="space-y-5 text-center py-4">
              <div className="h-16 w-16 bg-emerald-50 text-emerald-800 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-[#2C2A26]">Enterprise Onboarded!</h3>
                <p className="text-xs text-[#706860] max-w-md mx-auto mt-1">
                  "{name}" is now provisioned in BCOS. Enterprise Admin invitation link created.
                </p>
              </div>

              <div className="bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl p-4 text-left max-w-md mx-auto space-y-2">
                <div className="text-[11px] font-semibold text-[#8C847C] uppercase">
                  Activation Token
                </div>
                <div className="flex items-center justify-between bg-white px-3 py-2 rounded-lg font-mono text-xs text-[#4A5D4E] border border-[#E8E2DD]">
                  <span>{createdInviteToken}</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(createdInviteToken);
                      setCopiedToken(true);
                      setTimeout(() => setCopiedToken(false), 2000);
                    }}
                    className="text-[#8C847C] hover:text-[#2C2A26]"
                  >
                    {copiedToken ? <CheckCircle2 className="w-4 h-4 text-emerald-800" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E8E2DD] bg-[#FDFCFB] flex items-center justify-between shrink-0">
          {step > 1 && step < 4 ? (
            <button
              onClick={() => setStep((prev) => prev - 1)}
              className="flex items-center gap-1 text-xs text-[#706860] hover:text-[#2C2A26] font-medium px-3 py-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={handleNextStep}
              className="flex items-center gap-1.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition-all"
            >
              <span>{step === 3 ? 'Provision Business' : 'Next Step'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinishAndSwitch}
              className="flex items-center gap-2 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-6 py-2.5 rounded-xl shadow-sm transition-all mx-auto"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch Enterprise Workspace</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
