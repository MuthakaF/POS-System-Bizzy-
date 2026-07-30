import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { SlideDrawer } from './SlideDrawer';
import { EnterpriseRole, PlatformRole, UserProfile } from '../types/bcos';
import {
  Building2,
  PlusCircle,
  ShieldAlert,
  CheckCircle2,
  RotateCcw,
  Store,
  ArrowUpRight,
  UserPlus,
  Users,
  Search,
  Eye,
  EyeOff,
  Edit3,
  Trash2,
  X,
  RefreshCw,
  Sparkles,
  KeyRound,
  ShieldCheck,
  Info,
} from 'lucide-react';

interface PlatformDashboardProps {
  onOpenOnboardingModal: () => void;
}

export const PlatformDashboard: React.FC<PlatformDashboardProps> = ({ onOpenOnboardingModal }) => {
  const {
    enterprises,
    setActiveEnterprise,
    setAppMode,
    auditLogs,
    resetToFirstInstallCleanSlate,
    loadPresetEnterprise,
    users,
    addEmployee,
    updateEmployeeRole,
    removeEmployee,
    currentUser,
  } = useBCOS();

  const [isAuditDrawerOpen, setIsAuditDrawerOpen] = useState(false);

  // Staff Onboarding Modal State
  const [showAddEmpModal, setShowAddEmpModal] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [showPinUserId, setShowPinUserId] = useState<string | null>(null);
  const [recentOnboardedUser, setRecentOnboardedUser] = useState<UserProfile | null>(null);

  // Filter state for staff roster
  const [searchQuery, setSearchQuery] = useState('');
  const [entFilter, setEntFilter] = useState<string>('all');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  // New Employee Form State
  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empEnterpriseId, setEmpEnterpriseId] = useState<string>(
    enterprises.length > 0 ? enterprises[0].id : 'platform'
  );
  const [empRole, setEmpRole] = useState<EnterpriseRole | PlatformRole>('enterprise_admin');
  const [empPin, setEmpPin] = useState(() => Math.floor(1000 + Math.random() * 9000).toString());

  const totalEnterprises = enterprises.length;
  const activeEnterprises = enterprises.filter((e) => e.status === 'active').length;

  const roleDefinitions = [
    { role: 'enterprise_owner', label: 'Owner / Executive', desc: 'Full business & financial control' },
    { role: 'enterprise_admin', label: 'Enterprise Admin', desc: 'Administrative & staff oversight' },
    { role: 'enterprise_manager', label: 'Store Manager', desc: 'Daily operations (Costs & margins hidden)' },
    { role: 'enterprise_supply_manager', label: 'Supply Chain Manager', desc: 'Inventory & PO issuing' },
    { role: 'enterprise_cashier', label: 'POS Cashier', desc: 'Checkout & customer lookup only' },
    { role: 'enterprise_waiter', label: 'Restaurant Waiter', desc: 'Table seating & firing kitchen orders' },
    { role: 'enterprise_kitchen', label: 'Kitchen Staff', desc: 'KDS prep queue display only' },
  ];

  const generatePin = () => Math.floor(1000 + Math.random() * 9000).toString();

  const handleOpenAddAdmin = () => {
    setEmpName('');
    setEmpEmail('');
    setEmpEnterpriseId(enterprises.length > 0 ? enterprises[0].id : 'platform');
    setEmpRole('enterprise_admin');
    setEmpPin(generatePin());
    setRecentOnboardedUser(null);
    setShowAddEmpModal(true);
  };

  const handleOpenAddWorker = () => {
    setEmpName('');
    setEmpEmail('');
    setEmpEnterpriseId(enterprises.length > 0 ? enterprises[0].id : 'platform');
    setEmpRole('enterprise_cashier');
    setEmpPin(generatePin());
    setRecentOnboardedUser(null);
    setShowAddEmpModal(true);
  };

  const handleOpenAddEmp = () => {
    handleOpenAddWorker();
  };

  const handleAddEmployeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empName.trim() || !empEmail.trim()) {
      alert('Please provide employee full name and email address.');
      return;
    }

    const created = addEmployee({
      name: empName,
      email: empEmail,
      role: empRole,
      pinCode: empPin,
    });

    if (empEnterpriseId && empEnterpriseId !== 'platform') {
      created.enterpriseId = empEnterpriseId;
    }

    setRecentOnboardedUser(created);
  };

  const handleUpdateRoleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateEmployeeRole(editingUser.id, editingUser.role);
      setEditingUser(null);
    }
  };

  // Filter staff list
  const filteredUsers = users.filter((u) => {
    if (entFilter !== 'all') {
      if (entFilter === 'platform' && u.enterpriseId !== null) return false;
      if (entFilter !== 'platform' && u.enterpriseId !== entFilter) return false;
    }
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = u.name.toLowerCase().includes(q);
      const matchEmail = u.email.toLowerCase().includes(q);
      const matchRole = u.role.toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchRole) return false;
    }
    return true;
  });

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 font-sans text-[#3C3833]">
      {/* Platform Header Banner */}
      <div className="bg-white border border-[#E8E2DD] rounded-2xl p-5 text-[#2C2A26] shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E8E2DD]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#2C2A26]">SaaS Platform Control</h1>
              <p className="text-xs text-[#8C847C]">Tenant registry, employee onboarding & security control</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleOpenAddAdmin}
              className="flex-1 sm:flex-none items-center justify-center gap-1.5 bg-[#2C2A26] hover:bg-[#1A1917] text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-sm transition-all border border-[#3C3833] flex"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Onboard Admin</span>
            </button>

            <button
              onClick={handleOpenAddWorker}
              className="flex-1 sm:flex-none items-center justify-center gap-1.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-3.5 py-2 rounded-xl shadow-sm transition-all border border-[#3D4E41] flex"
            >
              <UserPlus className="w-4 h-4" />
              <span>Onboard Worker</span>
            </button>

            <button
              onClick={onOpenOnboardingModal}
              className="flex-1 sm:flex-none items-center justify-center gap-1.5 bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#2C2A26] font-bold text-xs px-3.5 py-2 rounded-xl border border-[#E8E2DD] transition-all flex"
            >
              <PlusCircle className="w-4 h-4 text-[#4A5D4E]" />
              <span>Onboard Enterprise</span>
            </button>

            <button
              onClick={() => setIsAuditDrawerOpen(true)}
              className="flex items-center gap-1.5 bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#3C3833] text-xs px-3 py-2 rounded-xl border border-[#E8E2DD] font-bold transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#4A5D4E]" />
              <span>Audit Log ({auditLogs.length})</span>
            </button>

            <button
              onClick={resetToFirstInstallCleanSlate}
              className="flex items-center gap-1.5 bg-[#F5F2F0] hover:bg-rose-50 hover:text-rose-800 text-[#706860] text-xs px-2.5 py-2 rounded-xl border border-[#E8E2DD] transition-colors font-bold"
              title="Reset system to empty database"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Core Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
          <div className="p-3 bg-[#F5F2F0] rounded-xl border border-[#E8E2DD]">
            <div className="text-[11px] font-bold text-[#8C847C]">Total Tenants</div>
            <div className="text-xl font-extrabold text-[#4A5D4E] mt-0.5">{totalEnterprises}</div>
            <div className="text-[10px] text-emerald-800 font-bold">{activeEnterprises} Active</div>
          </div>

          <div className="p-3 bg-[#F5F2F0] rounded-xl border border-[#E8E2DD]">
            <div className="text-[11px] font-bold text-[#8C847C]">Onboarded Staff</div>
            <div className="text-xl font-extrabold text-[#2C2A26] mt-0.5">{users.length} Users</div>
            <div className="text-[10px] text-[#706860] font-medium">Active Credentials & PINs</div>
          </div>

          <div className="p-3 bg-[#F5F2F0] rounded-xl border border-[#E8E2DD]">
            <div className="text-[11px] font-bold text-[#8C847C]">System Health</div>
            <div className="text-xl font-extrabold text-emerald-800 mt-0.5 flex items-center gap-1">
              <span>99.9%</span>
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <div className="text-[10px] text-[#8C847C]">Cloud Run Active</div>
          </div>

          <div className="p-3 bg-[#F5F2F0] rounded-xl border border-[#E8E2DD]">
            <div className="text-[11px] font-bold text-[#8C847C]">SaaS MRR</div>
            <div className="text-xl font-extrabold text-[#2C2A26] mt-0.5 font-mono">
              ${(totalEnterprises * 299).toLocaleString()}
            </div>
            <div className="text-[10px] text-[#706860]">$299/mo per tenant</div>
          </div>
        </div>
      </div>

      {/* Main Tenant Section */}
      {totalEnterprises === 0 ? (
        <div className="bg-white border-2 border-dashed border-[#E8E2DD] rounded-2xl p-8 text-center space-y-4 shadow-sm">
          <div className="h-12 w-12 bg-[#F5F2F0] text-[#4A5D4E] rounded-xl flex items-center justify-center mx-auto border border-[#E8E2DD]">
            <Store className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#2C2A26]">Database Empty</h3>
            <p className="text-[#8C847C] text-xs max-w-sm mx-auto mt-1">
              Initial platform install verified. Onboard an enterprise business or test with a preset.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              onClick={onOpenOnboardingModal}
              className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
            >
              + Onboard Enterprise
            </button>

            <button
              onClick={() => loadPresetEnterprise('ent-retail-01')}
              className="bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#3C3833] font-bold text-xs px-3.5 py-2.5 rounded-xl border border-[#E8E2DD]"
            >
              Denlight Retail Preset
            </button>

            <button
              onClick={() => loadPresetEnterprise('ent-rest-02')}
              className="bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#3C3833] font-bold text-xs px-3.5 py-2.5 rounded-xl border border-[#E8E2DD]"
            >
              ByteBite Restaurant Preset
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#2C2A26] flex items-center gap-2">
              <Store className="w-4 h-4 text-[#4A5D4E]" />
              Tenants & Workspaces ({totalEnterprises})
            </h2>

            <button
              onClick={onOpenOnboardingModal}
              className="text-xs font-bold text-[#4A5D4E] hover:underline flex items-center gap-1"
            >
              + Add Business
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enterprises.map((ent) => (
              <div
                key={ent.id}
                className="bg-white border border-[#E8E2DD] rounded-2xl p-4 flex flex-col justify-between shadow-sm hover:border-[#D6D0C9] transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F5F2F0] text-[#4A5D4E] font-bold border border-[#E8E2DD]">
                        {ent.code}
                      </span>
                      <h3 className="text-sm font-bold text-[#2C2A26] mt-1">{ent.name}</h3>
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                        ent.status === 'active'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {ent.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-[#706860] bg-[#F5F2F0] p-2.5 rounded-xl border border-[#E8E2DD]">
                    <div>
                      <div className="text-[10px] text-[#8C847C]">Category</div>
                      <div className="font-bold text-[#2C2A26] capitalize">{ent.category}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#8C847C]">Industry</div>
                      <div className="font-bold text-[#2C2A26]">{ent.industry}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-[#E8E2DD] flex items-center justify-between">
                  <span className="text-[10px] text-[#8C847C] font-mono">
                    {ent.adminEmail}
                  </span>

                  <button
                    onClick={() => {
                      setActiveEnterprise(ent);
                      setAppMode('enterprise');
                    }}
                    className="flex items-center gap-1 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-3 py-1.5 rounded-lg shadow-sm transition-all"
                  >
                    <span>Enter Workspace</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Staff & Employee Roster Control Panel */}
      <div className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E8E2DD] pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#2C2A26]">Global Staff Onboarding & Roster</h2>
              <p className="text-xs text-[#8C847C]">
                Onboard employees with email, name, role assignment, and timeclock PIN pass
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 text-[#8C847C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search staff..."
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
              />
            </div>

            {/* Tenant Filter */}
            <select
              value={entFilter}
              onChange={(e) => setEntFilter(e.target.value)}
              className="bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-2.5 py-1.5 text-xs text-[#2C2A26] font-medium focus:outline-none focus:border-[#4A5D4E]"
            >
              <option value="all">All Tenants</option>
              {enterprises.map((ent) => (
                <option key={ent.id} value={ent.id}>
                  {ent.name}
                </option>
              ))}
            </select>

            {/* Onboard Actions */}
            <button
              onClick={handleOpenAddAdmin}
              className="bg-[#2C2A26] hover:bg-[#1A1917] text-white font-bold text-xs px-3 py-1.5 rounded-xl shadow-sm transition-all flex items-center gap-1.5 border border-[#3C3833]"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>+ Admin</span>
            </button>
            <button
              onClick={handleOpenAddWorker}
              className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-3 py-1.5 rounded-xl shadow-sm transition-all flex items-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>+ Worker</span>
            </button>
          </div>
        </div>

        {/* Staff Table / Cards */}
        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-10 bg-[#FDFCFB] border border-dashed border-[#E8E2DD] rounded-xl space-y-2">
              <Users className="w-7 h-7 text-[#8C847C] mx-auto" />
              <p className="text-sm font-bold text-[#2C2A26]">No staff found</p>
              <p className="text-xs text-[#8C847C]">Click "Onboard Employee" to register staff members.</p>
            </div>
          ) : (
            filteredUsers.map((user) => {
              const entName =
                enterprises.find((e) => e.id === user.enterpriseId)?.name || 'Platform Admin';

              return (
                <div
                  key={user.id}
                  className="p-3.5 bg-[#FDFCFB] border border-[#E8E2DD] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-[#D6D0C9] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#F5F2F0] border border-[#E8E2DD] flex items-center justify-center font-bold text-[#4A5D4E] text-sm shrink-0">
                      {user.name[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-[#2C2A26] text-xs">{user.name}</h4>
                        <span className="text-[10px] px-2 py-0.2 rounded font-mono bg-[#F5F2F0] text-[#706860] border border-[#E8E2DD]">
                          {entName}
                        </span>
                      </div>
                      <p className="text-xs text-[#706860] font-mono">{user.email}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E8E2DD]">
                    {/* Role Badge */}
                    <span className="text-[10px] font-mono uppercase font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {user.role.replace('enterprise_', '').replace('platform_', '').toUpperCase()}
                    </span>

                    {/* PIN Code */}
                    <div className="flex items-center gap-1 bg-[#F5F2F0] px-2 py-1 rounded-lg border border-[#E8E2DD] text-xs font-mono">
                      <span className="text-[#8C847C]">PIN:</span>
                      <span className="font-bold text-[#2C2A26]">
                        {showPinUserId === user.id ? user.pinCode : '••••'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowPinUserId(showPinUserId === user.id ? null : user.id)}
                        className="text-[#706860] hover:text-[#2C2A26] p-0.5 ml-1"
                      >
                        {showPinUserId === user.id ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      </button>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingUser(user)}
                        className="p-1.5 text-[#4A5D4E] hover:bg-[#F5F2F0] rounded-lg border border-transparent hover:border-[#E8E2DD]"
                        title="Edit Role"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      {currentUser.id !== user.id && (
                        <button
                          onClick={() => {
                            if (confirm(`Remove staff member ${user.name}?`)) {
                              removeEmployee(user.id);
                            }
                          }}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg border border-transparent hover:border-rose-200"
                          title="Deactivate Employee"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Audit Log Drawer */}
      <SlideDrawer
        isOpen={isAuditDrawerOpen}
        onClose={() => setIsAuditDrawerOpen(false)}
        title="Zero Trust Platform Audit Stream"
        subtitle={`${auditLogs.length} security events recorded`}
      >
        <div className="divide-y divide-[#E8E2DD] font-mono text-xs">
          {auditLogs.map((log) => (
            <div key={log.id} className="py-3 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[#4A5D4E] font-bold">{log.action}</span>
                <span className="text-[10px] text-[#8C847C]">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <div className="text-[#2C2A26] font-sans text-xs">{log.details}</div>
              <div className="flex items-center justify-between text-[10px] text-[#8C847C]">
                <span>{log.actorName} ({log.actorRole})</span>
                <span>IP: {log.ipAddress}</span>
              </div>
            </div>
          ))}
        </div>
      </SlideDrawer>

      {/* ======================================================== */}
      {/* MODAL: ONBOARD NEW EMPLOYEE                              */}
      {/* ======================================================== */}
      {showAddEmpModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2DD] rounded-2xl w-full max-w-lg p-6 text-[#3C3833] shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#E8E2DD] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#2C2A26]">Onboard Employee & Assign Role</h3>
                  <p className="text-xs text-[#8C847C]">
                    Enter email, name, target enterprise, and role permissions
                  </p>
                </div>
              </div>
              <button onClick={() => setShowAddEmpModal(false)} className="p-1 text-[#8C847C] hover:text-[#2C2A26]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {recentOnboardedUser ? (
              /* Success Confirmation Card */
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    <span>Employee Successfully Onboarded!</span>
                  </div>
                  <p className="text-xs text-emerald-800">
                    System credentials and 4-digit PIN pass have been assigned.
                  </p>

                  <div className="bg-white p-3.5 rounded-lg border border-emerald-200 text-xs space-y-2 font-mono">
                    <div className="flex justify-between">
                      <span className="text-[#8C847C]">Full Name:</span>
                      <strong className="text-[#2C2A26]">{recentOnboardedUser.name}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8C847C]">Work Email:</span>
                      <strong className="text-[#2C2A26]">{recentOnboardedUser.email}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8C847C]">Role Assignment:</span>
                      <span className="font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">
                        {recentOnboardedUser.role.replace('enterprise_', '').toUpperCase()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-1 border-t border-emerald-100">
                      <span className="text-[#8C847C]">Timeclock PIN Pass:</span>
                      <span className="text-base font-bold text-emerald-900 tracking-wider">
                        {recentOnboardedUser.pinCode}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setRecentOnboardedUser(null);
                      setEmpName('');
                      setEmpEmail('');
                      setEmpPin(generatePin());
                    }}
                    className="flex-1 py-2.5 bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#2C2A26] font-bold text-xs rounded-xl border border-[#E8E2DD]"
                  >
                    Onboard Another Employee
                  </button>
                  <button
                    onClick={() => setShowAddEmpModal(false)}
                    className="flex-1 py-2.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-white font-bold text-xs rounded-xl shadow-sm"
                  >
                    Done / Return to Platform
                  </button>
                </div>
              </div>
            ) : (
              /* Onboarding Form */
              <form onSubmit={handleAddEmployeeSubmit} className="space-y-4">
                {/* Employee Full Name */}
                <div>
                  <label className="block text-xs font-bold text-[#706860] mb-1">
                    Employee Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={empName}
                    onChange={(e) => setEmpName(e.target.value)}
                    placeholder="e.g. Michael Scott"
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-3.5 py-2 text-xs text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-bold text-[#706860] mb-1">
                    Work Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={empEmail}
                    onChange={(e) => setEmpEmail(e.target.value)}
                    placeholder="e.g. michael.scott@dundermifflin.com"
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-3.5 py-2 text-xs text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
                  />
                </div>

                {/* Target Enterprise */}
                <div>
                  <label className="block text-xs font-bold text-[#706860] mb-1">
                    Target Enterprise / Tenant Workspace <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={empEnterpriseId}
                    onChange={(e) => setEmpEnterpriseId(e.target.value)}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-3.5 py-2 text-xs text-[#2C2A26] font-bold focus:outline-none focus:border-[#4A5D4E]"
                  >
                    <option value="platform">Platform Global Superadmin</option>
                    {enterprises.map((ent) => (
                      <option key={ent.id} value={ent.id}>
                        {ent.name} ({ent.code} - {ent.category})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Role Assignment */}
                <div>
                  <label className="block text-xs font-bold text-[#706860] mb-1">
                    Role & Security Authorization <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={empRole}
                    onChange={(e) => setEmpRole(e.target.value as EnterpriseRole | PlatformRole)}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-3.5 py-2 text-xs text-[#2C2A26] font-bold focus:outline-none focus:border-[#4A5D4E]"
                  >
                    <option value="enterprise_admin">Enterprise Owner / Admin (Full Access)</option>
                    <option value="enterprise_manager">Store Manager (Hidden Costs & Profit Margins)</option>
                    <option value="enterprise_supply_manager">Supply Chain Manager (Inventory & POs)</option>
                    <option value="enterprise_cashier">POS Cashier / Salesperson (Checkout Only)</option>
                    <option value="enterprise_waiter">Restaurant Waiter (Tables & Orders)</option>
                    <option value="enterprise_kitchen">Kitchen Staff (KDS Display Only)</option>
                  </select>
                </div>

                {/* Role Rules Preview */}
                <div className="p-3 bg-[#F9F7F5] border border-[#E8E2DD] rounded-xl space-y-1 text-xs">
                  <div className="font-bold text-[#2C2A26] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#4A5D4E]" />
                    <span>Role Security Rule Enforcement</span>
                  </div>
                  <p className="text-[#706860] text-[11px]">
                    {roleDefinitions.find((r) => r.role === empRole)?.desc || 'Standard role permissions apply.'}
                  </p>
                </div>

                {/* Timeclock PIN */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#706860]">
                      4-Digit Staff Timeclock PIN Pass
                    </label>
                    <button
                      type="button"
                      onClick={() => setEmpPin(generatePin())}
                      className="text-[10px] font-bold text-[#4A5D4E] hover:underline flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" /> Regenerate
                    </button>
                  </div>
                  <input
                    type="text"
                    maxLength={4}
                    required
                    value={empPin}
                    onChange={(e) => setEmpPin(e.target.value)}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-3.5 py-2 text-center text-lg font-mono tracking-widest text-[#2C2A26] font-bold focus:outline-none focus:border-[#4A5D4E]"
                  />
                </div>

                {/* Actions */}
                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddEmpModal(false)}
                    className="flex-1 py-2.5 bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#2C2A26] font-bold text-xs rounded-xl border border-[#E8E2DD]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                  >
                    Confirm & Onboard Staff
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* EDIT ROLE MODAL */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2DD] rounded-2xl w-full max-w-md p-6 text-[#3C3833] shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8E2DD] pb-3">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-[#4A5D4E]" />
                <h3 className="font-bold text-base text-[#2C2A26]">Update Employee Role</h3>
              </div>
              <button onClick={() => setEditingUser(null)} className="p-1 text-[#8C847C] hover:text-[#2C2A26]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateRoleSubmit} className="space-y-4">
              <div className="p-3 bg-[#F9F7F5] border border-[#E8E2DD] rounded-xl text-xs space-y-1">
                <div>
                  Staff Member: <strong className="text-[#2C2A26]">{editingUser.name}</strong>
                </div>
                <div>
                  Email: <span className="font-mono text-[#706860]">{editingUser.email}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#706860] mb-1">
                  Assigned Role
                </label>
                <select
                  value={editingUser.role}
                  onChange={(e) =>
                    setEditingUser({
                      ...editingUser,
                      role: e.target.value as EnterpriseRole | PlatformRole,
                    })
                  }
                  className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-3.5 py-2 text-xs text-[#2C2A26] font-bold focus:outline-none focus:border-[#4A5D4E]"
                >
                  <option value="enterprise_admin">Enterprise Owner / Admin (Full Access)</option>
                  <option value="enterprise_manager">Store Manager (Hidden Costs & Profit Margins)</option>
                  <option value="enterprise_supply_manager">Supply Chain Manager (Inventory & POs)</option>
                  <option value="enterprise_cashier">POS Cashier / Salesperson (Checkout Only)</option>
                  <option value="enterprise_waiter">Restaurant Waiter (Tables & Orders)</option>
                  <option value="enterprise_kitchen">Kitchen Staff (KDS Display Only)</option>
                </select>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="flex-1 py-2 bg-[#F5F2F0] text-[#2C2A26] font-bold text-xs rounded-xl border border-[#E8E2DD]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-[#4A5D4E] text-white font-bold text-xs rounded-xl shadow-sm"
                >
                  Save Role Change
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
