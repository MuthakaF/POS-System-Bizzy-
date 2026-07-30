import React, { useState, useEffect } from 'react';
import { BCOSProvider, useBCOS } from './context/BCOSContext';
import { LoginScreen } from './components/LoginScreen';
import { Header } from './components/Header';
import { DayLifecycleBar } from './components/DayLifecycleBar';
import { PlatformDashboard } from './components/PlatformDashboard';
import { EnterpriseOnboardingWizard } from './components/EnterpriseOnboardingWizard';
import { RetailPOS } from './components/RetailPOS';
import { RestaurantFloorPlan } from './components/RestaurantFloorPlan';
import { KitchenDisplaySystem } from './components/KitchenDisplaySystem';
import { DeliveryDispatch } from './components/DeliveryDispatch';
import { InventoryManager } from './components/InventoryManager';
import { CashDrawerManager } from './components/CashDrawerManager';
import { PurchasingManager } from './components/PurchasingManager';
import { EmployeeManager } from './components/EmployeeManager';
import { CRMManager } from './components/CRMManager';
import { ExpensesManager } from './components/ExpensesManager';
import { AnalyticsReports } from './components/AnalyticsReports';
import { HardwareDiagnostics } from './components/HardwareDiagnostics';
import { AuditLogsViewer } from './components/AuditLogsViewer';
import { BizzyAIPilot } from './components/BizzyAIPilot';
import { RoleSwitchModal } from './components/RoleSwitchModal';
import { getRolePermissions } from './utils/permissions';

import {
  ShoppingCart,
  ChefHat,
  Truck,
  Package,
  Vault,
  BarChart3,
  Users,
  ShieldCheck,
  QrCode,
  Sparkles,
  Receipt,
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { isAuthenticated, appMode, activeEnterprise, currentUser } = useBCOS();

  const [activeTab, setActiveTab] = useState<string>('pos');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState<boolean>(false);

  const permissions = getRolePermissions(currentUser?.role || 'enterprise_admin');

  // Tab configurations for Enterprise Workspaces
  const rawTabs = [
    { id: 'pos', label: activeEnterprise?.category === 'restaurant' ? 'Table Floorplan' : 'POS Checkout', icon: ShoppingCart },
    ...(activeEnterprise?.category === 'restaurant' ? [{ id: 'kds', label: 'Kitchen Queue', icon: ChefHat }] : []),
    ...(activeEnterprise?.category === 'delivery' ? [{ id: 'delivery', label: 'Dispatch', icon: Truck }] : []),
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'cash', label: 'Cash Drawer', icon: Vault },
    { id: 'purchasing', label: 'Purchasing PO', icon: Truck },
    { id: 'crm', label: 'Customers', icon: Users },
    { id: 'expenses', label: 'Expenses', icon: Receipt },
    { id: 'analytics', label: 'Analytics BI', icon: BarChart3 },
    { id: 'employees', label: 'Staff & Onboarding', icon: Users },
    { id: 'hardware', label: 'Hardware', icon: QrCode },
    { id: 'audit', label: 'Audit Trail', icon: ShieldCheck },
    { id: 'ai_pilot', label: 'AI Co-Pilot', icon: Sparkles },
  ];

  // Dynamically filter tabs based on user role permissions
  const tabs = rawTabs.filter((t) => permissions.allowedTabs.includes(t.id));

  // Auto fallback to first allowed tab if currently activeTab is unauthorized
  useEffect(() => {
    if (isAuthenticated && tabs.length > 0 && !tabs.some((t) => t.id === activeTab)) {
      setActiveTab(tabs[0].id);
    }
  }, [isAuthenticated, currentUser?.role, tabs, activeTab]);

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#3C3833] flex flex-col font-sans selection:bg-[#4A5D4E] selection:text-white">
      {/* Top Header Controls */}
      <Header
        onOpenOnboardingModal={() => setIsOnboardingOpen(true)}
        onToggleAIPilot={() => setActiveTab('ai_pilot')}
        onOpenHardwareModal={() => setActiveTab('hardware')}
        onOpenClockModal={() => setActiveTab('employees')}
        onOpenRoleModal={() => setIsRoleModalOpen(true)}
      />

      {/* Main Workspace Body */}
      {appMode === 'platform' ? (
        <PlatformDashboard onOpenOnboardingModal={() => setIsOnboardingOpen(true)} />
      ) : (
        <div className="flex-1 flex flex-col">
          {/* Day Lifecycle Workflow Timeline */}
          <DayLifecycleBar activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* Sub-Navigation Tabs Bar */}
          <div className="bg-[#F5F2F0] border-b border-[#E8E2DD] px-4 py-2 overflow-x-auto no-scrollbar">
            <div className="max-w-7xl mx-auto flex items-center gap-1.5 min-w-max">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-[#4A5D4E] text-[#FDFCFB] shadow-sm'
                        : 'text-[#706860] hover:text-[#2C2A26] hover:bg-[#EBE7E4]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Workspace Tab View Switcher */}
          <main className="flex-1 overflow-y-auto">
            {activeTab === 'pos' && (
              activeEnterprise?.category === 'restaurant' ? <RestaurantFloorPlan /> : <RetailPOS />
            )}
            {activeTab === 'kds' && <KitchenDisplaySystem />}
            {activeTab === 'delivery' && <DeliveryDispatch />}
            {activeTab === 'inventory' && <InventoryManager />}
            {activeTab === 'cash' && <CashDrawerManager />}
            {activeTab === 'purchasing' && <PurchasingManager />}
            {activeTab === 'crm' && <CRMManager />}
            {activeTab === 'expenses' && <ExpensesManager />}
            {activeTab === 'analytics' && <AnalyticsReports />}
            {activeTab === 'employees' && <EmployeeManager />}
            {activeTab === 'hardware' && <HardwareDiagnostics />}
            {activeTab === 'audit' && <AuditLogsViewer />}
            {activeTab === 'ai_pilot' && <BizzyAIPilot />}
          </main>
        </div>
      )}

      {/* Enterprise Onboarding Wizard Modal */}
      <EnterpriseOnboardingWizard
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
      />

      {/* Role Switcher Modal */}
      <RoleSwitchModal
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <BCOSProvider>
      <MainAppContent />
    </BCOSProvider>
  );
}
