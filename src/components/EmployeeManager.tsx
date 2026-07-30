import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { getRolePermissions } from '../utils/permissions';
import { EnterpriseRole, PlatformRole, UserProfile } from '../types/bcos';
import {
  Users,
  KeyRound,
  ShieldCheck,
  UserPlus,
  Lock,
  X,
  CheckCircle2,
  Eye,
  EyeOff,
  UserCheck,
  Trash2,
  Edit3,
  RefreshCw,
  Search,
  Filter,
  ShieldAlert,
  Sparkles,
  Info,
  BadgeCheck,
} from 'lucide-react';

export const EmployeeManager: React.FC = () => {
  const {
    users,
    currentUser,
    activeEnterprise,
    clockInUser,
    clockOutUser,
    addEmployee,
    updateEmployeeRole,
    removeEmployee,
    switchUserRole,
  } = useBCOS();

  const permissions = getRolePermissions(currentUser.role);
  const [pinInput, setPinInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [showPinUserId, setShowPinUserId] = useState<string | null>(null);
  const [recentOnboardedUser, setRecentOnboardedUser] = useState<UserProfile | null>(null);

  // New Employee Form State
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<EnterpriseRole | PlatformRole>('enterprise_cashier');
  const [newPin, setNewPin] = useState(() => Math.floor(1000 + Math.random() * 9000).toString());

  // Role Options Metadata & Strict Rule Definitions
  const roleDefinitions: {
    role: EnterpriseRole | PlatformRole;
    title: string;
    description: string;
    permissionsRules: string[];
    restrictedRules: string[];
    badgeBg: string;
    badgeText: string;
  }[] = [
    {
      role: 'enterprise_owner',
      title: 'Enterprise Owner',
      description: 'Root business account holder with full operational & financial control.',
      permissionsRules: [
        'Full financial & sales reporting',
        'Buying cost prices & profit margin analysis',
        'Employee onboarding, role updates & salaries',
        'Store settings & offline sync overrides',
      ],
      restrictedRules: [],
      badgeBg: 'bg-emerald-50 border-emerald-200',
      badgeText: 'text-emerald-800',
    },
    {
      role: 'enterprise_admin',
      title: 'Enterprise Admin',
      description: 'Business administrator with broad managerial authority.',
      permissionsRules: [
        'Full financial analytics & margin visibility',
        'Create & edit products and prices',
        'Full Purchase Order approval & vendor management',
        'Staff management & audit logs access',
      ],
      restrictedRules: [],
      badgeBg: 'bg-emerald-50 border-emerald-200',
      badgeText: 'text-emerald-800',
    },
    {
      role: 'enterprise_manager',
      title: 'Store Manager',
      description: 'Operational supervisor overseeing daily store workflow & staff shifts.',
      permissionsRules: [
        'POS Checkout, KDS, Delivery & CRM access',
        'Shift reconciliation & cash drawer oversight',
        'View inventory catalog & timeclock attendance',
        'Approve limited refunds & void requests',
      ],
      restrictedRules: [
        'Hidden buying cost prices',
        'Hidden profit margin calculations',
        'Hidden overall financial summary reports',
        'Cannot onboard/delete employees',
      ],
      badgeBg: 'bg-blue-50 border-blue-200',
      badgeText: 'text-blue-800',
    },
    {
      role: 'enterprise_supply_manager',
      title: 'Supply Chain Manager',
      description: 'Procurement specialist managing inventory, stock counts & PO requests.',
      permissionsRules: [
        'Inventory catalog & stock quantity adjustments',
        'Issue Purchase Orders (PO) to vendors',
        'Manage supplier contacts & lead times',
        'Hardware diagnostics access',
      ],
      restrictedRules: [
        'No POS sales register access',
        'No money handling or cash drawer control',
        'Hidden buying cost prices & profit margins',
      ],
      badgeBg: 'bg-amber-50 border-amber-200',
      badgeText: 'text-amber-800',
    },
    {
      role: 'enterprise_cashier',
      title: 'POS Cashier / Salesperson',
      description: 'Frontline checkout operator handling customer sales & receipting.',
      permissionsRules: [
        'Process sales via cash, card & store credit',
        'Customer lookup & loyalty points tracking',
        'Open/close personal register shift',
      ],
      restrictedRules: [
        'No access to buying cost prices or profit margins',
        'Cannot edit product catalog or price lists',
        'Cannot issue Purchase Orders',
        'Cannot access employee roster or reports',
      ],
      badgeBg: 'bg-purple-50 border-purple-200',
      badgeText: 'text-purple-800',
    },
    {
      role: 'enterprise_waiter',
      title: 'Restaurant Waiter',
      description: 'Floor service staff managing table seating & ordering.',
      permissionsRules: [
        'Table layout & guest seating management',
        'Order entry & firing items to kitchen (KDS)',
        'Table bill printing & split payments',
      ],
      restrictedRules: [
        'No back-office administrative access',
        'No financial margin visibility',
        'Cannot edit store catalog',
      ],
      badgeBg: 'bg-orange-50 border-orange-200',
      badgeText: 'text-orange-800',
    },
    {
      role: 'enterprise_kitchen',
      title: 'Kitchen Staff',
      description: 'Back-of-house culinary team operating Kitchen Display System (KDS).',
      permissionsRules: [
        'View live order queues on KDS screen',
        'Mark dishes as preparing, ready or served',
      ],
      restrictedRules: [
        'Dedicated to Kitchen Display System only',
        'No register or customer data access',
      ],
      badgeBg: 'bg-rose-50 border-rose-200',
      badgeText: 'text-rose-800',
    },
  ];

  // Include platform roles if superadmin
  if (currentUser.role === 'platform_superadmin') {
    roleDefinitions.unshift({
      role: 'platform_superadmin',
      title: 'Platform Superadmin',
      description: 'Global system administrator across all business accounts.',
      permissionsRules: [
        'Multi-tenant enterprise creation & onboarding',
        'Global system override & audit ledger access',
        'Cross-tenant workspace switching',
      ],
      restrictedRules: [],
      badgeBg: 'bg-stone-100 border-stone-300',
      badgeText: 'text-stone-900',
    });
  }

  const generateRandomPin = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  const handleOpenAddAdminModal = () => {
    setNewName('');
    setNewEmail('');
    setNewRole('enterprise_admin');
    setNewPin(generateRandomPin());
    setRecentOnboardedUser(null);
    setShowAddModal(true);
  };

  const handleOpenAddWorkerModal = () => {
    setNewName('');
    setNewEmail('');
    setNewRole('enterprise_cashier');
    setNewPin(generateRandomPin());
    setRecentOnboardedUser(null);
    setShowAddModal(true);
  };

  const handleOpenAddModal = () => {
    handleOpenAddWorkerModal();
  };

  const handleAddEmployeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) {
      alert('Please provide a valid full name and email address.');
      return;
    }

    const created = addEmployee({
      name: newName,
      email: newEmail,
      role: newRole,
      pinCode: newPin,
    });

    setRecentOnboardedUser(created);
  };

  const handleUpdateRoleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateEmployeeRole(editingUser.id, editingUser.role);
      setEditingUser(null);
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = clockInUser(pinInput);
    if (success) {
      alert('Authentication & Clock-In Successful!');
      setPinInput('');
    } else {
      alert('Invalid Staff PIN code.');
    }
  };

  // Filter users by current enterprise if applicable & search/role filters
  const enterpriseUsers = users.filter((u) => {
    // Hide superadmin users completely from non-superadmin users
    if (currentUser.role !== 'platform_superadmin' && u.role === 'platform_superadmin') {
      return false;
    }
    if (currentUser.role !== 'platform_superadmin' && activeEnterprise) {
      if (u.enterpriseId && u.enterpriseId !== activeEnterprise.id) return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = u.name.toLowerCase().includes(q);
      const matchEmail = u.email.toLowerCase().includes(q);
      const matchRole = u.role.toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchRole) return false;
    }
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    return true;
  });

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833] font-sans">
      {/* Page Header */}
      <div className="bg-white border border-[#E8E2DD] p-5 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-[#2C2A26]">Staff Roster & Role Onboarding</h2>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-[#E8E2DD] text-[#4A5D4E] uppercase">
                {activeEnterprise ? activeEnterprise.name : 'Platform Admin'}
              </span>
            </div>
            <p className="text-xs text-[#8C847C] mt-0.5">
              Onboard employees, assign role permissions & manage PIN timeclock access
            </p>
          </div>
        </div>

        {permissions.canManageEmployees ? (
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={handleOpenAddAdminModal}
              className="flex-1 md:flex-none bg-[#2C2A26] hover:bg-[#1A1917] text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 border border-[#3C3833]"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>+ Onboard Admin</span>
            </button>
            <button
              onClick={handleOpenAddWorkerModal}
              className="flex-1 md:flex-none bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>+ Onboard Worker</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-xs font-bold text-[#8C847C] bg-[#F5F2F0] px-4 py-2.5 rounded-xl border border-[#E8E2DD]">
            <Lock className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Staff Onboarding Restricted (Admin Only)</span>
          </div>
        )}
      </div>

      {/* Security Rules Banner */}
      <div className="bg-[#F9F7F5] border border-[#E8E2DD] rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-start sm:items-center gap-2.5">
          <Info className="w-4 h-4 text-[#4A5D4E] shrink-0 mt-0.5 sm:mt-0" />
          <span className="text-[#625B54]">
            <strong>Role Permission Enforcement:</strong> Managers are strictly restricted from seeing buying costs & profit margins. Cashiers & waiters access front-of-house only.
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-[#706860] shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          <span>Zero-Trust Enterprise Policy</span>
        </div>
      </div>

      {/* Main Grid: Timeclock + Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Staff Timeclock & Quick Role Switcher */}
        <div className="space-y-6">
          {/* Staff PIN Timeclock */}
          <div className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E8E2DD] pb-3">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-[#4A5D4E]" />
                <h3 className="font-bold text-[#2C2A26] text-base">Staff PIN Timeclock</h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5F2F0] text-[#706860]">
                Terminal 01
              </span>
            </div>

            <form onSubmit={handlePinSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#706860] mb-1">
                  Enter Employee 4-Digit PIN
                </label>
                <input
                  type="password"
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="****"
                  className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-4 py-3 text-center text-3xl font-mono tracking-widest text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs rounded-xl shadow-sm transition-all"
              >
                Authenticate & Clock In Shift
              </button>
            </form>

            {/* Currently Logged In Session Status */}
            <div className="pt-2 border-t border-[#E8E2DD] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#8C847C]">Active Session:</span>
                <span className="font-bold text-[#2C2A26]">{currentUser.name}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#8C847C]">Assigned Role:</span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#F5F2F0] text-[#4A5D4E]">
                  {currentUser.role.replace('enterprise_', '').replace('platform_', '').toUpperCase()}
                </span>
              </div>

              {currentUser.shiftStatus === 'clocked_in' ? (
                <button
                  onClick={clockOutUser}
                  className="w-full mt-1 py-2 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-bold text-xs rounded-xl transition-all"
                >
                  Clock Out Current Shift
                </button>
              ) : (
                <div className="text-center py-1.5 text-xs text-[#8C847C] font-mono">
                  Currently Clocked Out
                </div>
              )}
            </div>
          </div>

          {/* Role Rule Reference Guide */}
          <div className="bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-3 shadow-sm">
            <h3 className="font-bold text-[#2C2A26] text-sm flex items-center gap-2 border-b border-[#E8E2DD] pb-2">
              <ShieldAlert className="w-4 h-4 text-[#4A5D4E]" />
              Role Permission Rules Matrix
            </h3>

            <div className="space-y-2.5 text-xs">
              {roleDefinitions.map((rd) => (
                <div key={rd.role} className="p-3 bg-[#F9F7F5] border border-[#E8E2DD] rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#2C2A26] text-xs">{rd.title}</span>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${rd.badgeBg} ${rd.badgeText}`}>
                      {rd.role.replace('enterprise_', '').toUpperCase()}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#706860]">{rd.description}</p>
                  
                  {rd.restrictedRules.length > 0 && (
                    <div className="pt-1 text-[10px] text-rose-700 space-y-0.5">
                      {rd.restrictedRules.map((rule, idx) => (
                        <div key={idx} className="flex items-center gap-1 font-mono">
                          <span>• ❌</span>
                          <span>{rule}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Employee Roster & Role Actions */}
        <div className="lg:col-span-2 bg-white border border-[#E8E2DD] rounded-2xl p-5 space-y-4 shadow-sm">
          {/* Search & Filter Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#E8E2DD] pb-4">
            <div>
              <h3 className="font-bold text-[#2C2A26] text-base">Registered Staff Roster</h3>
              <p className="text-xs text-[#8C847C]">
                {enterpriseUsers.length} employee record{enterpriseUsers.length !== 1 ? 's' : ''} active
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {/* Search Bar */}
              <div className="relative flex-1 sm:w-48">
                <Search className="w-3.5 h-3.5 text-[#8C847C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email..."
                  className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
                />
              </div>

              {/* Role Filter */}
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-2.5 py-1.5 text-xs text-[#2C2A26] font-medium focus:outline-none focus:border-[#4A5D4E]"
              >
                <option value="all">All Roles</option>
                <option value="enterprise_owner">Owner</option>
                <option value="enterprise_admin">Admin</option>
                <option value="enterprise_manager">Manager</option>
                <option value="enterprise_supply_manager">Supply Manager</option>
                <option value="enterprise_cashier">Cashier</option>
                <option value="enterprise_waiter">Waiter</option>
                <option value="enterprise_kitchen">Kitchen Staff</option>
              </select>
            </div>
          </div>

          {/* Roster Cards List */}
          <div className="space-y-3 max-h-[680px] overflow-y-auto pr-1">
            {enterpriseUsers.length === 0 ? (
              <div className="text-center py-12 bg-[#FDFCFB] border border-dashed border-[#E8E2DD] rounded-xl space-y-2">
                <Users className="w-8 h-8 text-[#8C847C] mx-auto" />
                <p className="text-sm font-bold text-[#2C2A26]">No staff members found</p>
                <p className="text-xs text-[#8C847C]">
                  Try clearing your search filters or click "Onboard New Employee" to register staff.
                </p>
              </div>
            ) : (
              enterpriseUsers.map((user) => {
                const roleDef = roleDefinitions.find((rd) => rd.role === user.role);
                const isCurrentUser = currentUser.id === user.id;

                return (
                  <div
                    key={user.id}
                    className={`p-4 bg-[#FDFCFB] border rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:border-[#D6D0C9] ${
                      isCurrentUser ? 'border-[#4A5D4E] ring-1 ring-[#4A5D4E]/20 bg-[#F9F8F7]' : 'border-[#E8E2DD]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="h-11 w-11 rounded-xl bg-[#F5F2F0] overflow-hidden border border-[#E8E2DD] flex items-center justify-center font-bold text-[#4A5D4E] text-base shrink-0">
                        {user.avatar ? (
                          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                          user.name[0]?.toUpperCase() || 'U'
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-[#2C2A26] text-sm">{user.name}</h4>
                          {isCurrentUser && (
                            <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-[#4A5D4E] text-white">
                              YOU
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#706860] font-mono">{user.email}</p>
                        <p className="text-[11px] text-[#8C847C]">{roleDef?.description || user.role}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E8E2DD]">
                      {/* Role Badge */}
                      <span
                        className={`text-[10px] font-mono uppercase font-bold px-2.5 py-1 rounded-lg border ${
                          roleDef?.badgeBg || 'bg-[#F5F2F0] border-[#E8E2DD]'
                        } ${roleDef?.badgeText || 'text-[#4A5D4E]'}`}
                      >
                        {user.role.replace('enterprise_', '').replace('platform_', '').toUpperCase()}
                      </span>

                      {/* Shift Status */}
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          user.shiftStatus === 'clocked_in'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-[#E8E2DD] text-[#706860]'
                        }`}
                      >
                        {user.shiftStatus === 'clocked_in' ? '● Clocked In' : 'Clocked Out'}
                      </span>

                      {/* PIN Code toggle view */}
                      <div className="flex items-center gap-1 bg-[#F5F2F0] px-2 py-1 rounded-lg border border-[#E8E2DD] text-xs font-mono">
                        <span className="text-[#8C847C]">PIN:</span>
                        <span className="font-bold text-[#2C2A26]">
                          {showPinUserId === user.id ? user.pinCode : '••••'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowPinUserId(showPinUserId === user.id ? null : user.id)}
                          className="text-[#706860] hover:text-[#2C2A26] p-0.5 ml-1"
                          title="Toggle PIN visibility"
                        >
                          {showPinUserId === user.id ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        </button>
                      </div>

                      {/* Admin Actions */}
                      {permissions.canManageEmployees && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setEditingUser(user)}
                            className="p-1.5 text-[#4A5D4E] hover:bg-[#F5F2F0] rounded-lg transition-colors border border-transparent hover:border-[#E8E2DD]"
                            title="Edit Employee Role"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          {!isCurrentUser && (
                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to deactivate employee ${user.name}?`)) {
                                  removeEmployee(user.id);
                                }
                              }}
                              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-200"
                              title="Deactivate Employee"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MODAL 1: ONBOARD NEW EMPLOYEE MODAL                     */}
      {/* ======================================================== */}
      {showAddModal && (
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
                    Enter staff credentials & select strict authorization tier
                  </p>
                </div>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-[#8C847C] hover:text-[#2C2A26]">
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
                    System credentials and PIN access pass have been generated.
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
                      <span className="text-[#8C847C]">Assigned Role:</span>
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
                      setNewName('');
                      setNewEmail('');
                      setNewPin(generateRandomPin());
                    }}
                    className="flex-1 py-2.5 bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#2C2A26] font-bold text-xs rounded-xl border border-[#E8E2DD]"
                  >
                    Onboard Another Staff
                  </button>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-white font-bold text-xs rounded-xl shadow-sm"
                  >
                    Done / Return to Roster
                  </button>
                </div>
              </div>
            ) : (
              /* Onboarding Form */
              <form onSubmit={handleAddEmployeeSubmit} className="space-y-4">
                {/* Admin vs Worker Quick Mode Selector */}
                <div className="grid grid-cols-2 gap-2 bg-[#F5F2F0] p-1.5 rounded-xl border border-[#E8E2DD]">
                  <button
                    type="button"
                    onClick={() => setNewRole('enterprise_admin')}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      newRole === 'enterprise_admin' || newRole === 'enterprise_owner'
                        ? 'bg-[#2C2A26] text-white shadow-sm'
                        : 'text-[#706860] hover:text-[#2C2A26]'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Onboard Admin</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (newRole === 'enterprise_admin' || newRole === 'enterprise_owner') {
                        setNewRole('enterprise_cashier');
                      }
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      newRole !== 'enterprise_admin' && newRole !== 'enterprise_owner'
                        ? 'bg-[#4A5D4E] text-white shadow-sm'
                        : 'text-[#706860] hover:text-[#2C2A26]'
                    }`}
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Onboard Worker</span>
                  </button>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-[#706860] mb-1">
                    Employee Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={
                      newRole === 'enterprise_admin'
                        ? 'e.g. Executive Manager / Co-Owner'
                        : 'e.g. Sarah Connor (Cashier / Waiter / Staff)'
                    }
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
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="e.g. sarah.connor@denlight.com"
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-3.5 py-2 text-xs text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
                  />
                </div>

                {/* Assigned Role */}
                <div>
                  <label className="block text-xs font-bold text-[#706860] mb-1">
                    Assigned Role & Security Level <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as EnterpriseRole | PlatformRole)}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-3.5 py-2 text-xs text-[#2C2A26] font-bold focus:outline-none focus:border-[#4A5D4E]"
                  >
                    <option value="enterprise_admin">Enterprise Owner / Admin (Full Access)</option>
                    <option value="enterprise_manager">Store Manager (No Buying Costs / Margins)</option>
                    <option value="enterprise_supply_manager">Supply Chain Manager (Inventory & POs)</option>
                    <option value="enterprise_cashier">POS Cashier / Salesperson (Checkout Only)</option>
                    <option value="enterprise_waiter">Restaurant Waiter (Tables & Orders)</option>
                    <option value="enterprise_kitchen">Kitchen Staff (KDS Display Only)</option>
                  </select>
                </div>

                {/* Role Selected Summary Box */}
                {(() => {
                  const selDef = roleDefinitions.find((rd) => rd.role === newRole);
                  if (!selDef) return null;
                  return (
                    <div className="p-3.5 bg-[#F9F7F5] border border-[#E8E2DD] rounded-xl space-y-1.5 text-xs">
                      <div className="font-bold text-[#2C2A26] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#4A5D4E]" />
                        <span>{selDef.title} Scope & Rules</span>
                      </div>
                      <p className="text-[#706860] text-[11px]">{selDef.description}</p>
                      <ul className="space-y-0.5 pt-1 text-[11px]">
                        {selDef.permissionsRules.map((pr, i) => (
                          <li key={i} className="flex items-center gap-1 text-[#4A5D4E]">
                            <CheckCircle2 className="w-3 h-3 shrink-0" />
                            <span>{pr}</span>
                          </li>
                        ))}
                      </ul>
                      {selDef.restrictedRules.length > 0 && (
                        <div className="pt-1 text-[10px] text-rose-700 font-mono space-y-0.5">
                          {selDef.restrictedRules.map((rr, i) => (
                            <div key={i}>❌ {rr}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Generated PIN Pass */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-[#706860]">
                      4-Digit Staff Timeclock PIN Pass
                    </label>
                    <button
                      type="button"
                      onClick={() => setNewPin(generateRandomPin())}
                      className="text-[10px] font-bold text-[#4A5D4E] hover:underline flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" /> Auto-Generate
                    </button>
                  </div>
                  <input
                    type="text"
                    maxLength={4}
                    required
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl px-3.5 py-2 text-center text-lg font-mono tracking-widest text-[#2C2A26] font-bold focus:outline-none focus:border-[#4A5D4E]"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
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

      {/* ======================================================== */}
      {/* MODAL 2: EDIT ROLE MODAL                                 */}
      {/* ======================================================== */}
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
                  Staff Name: <strong className="text-[#2C2A26]">{editingUser.name}</strong>
                </div>
                <div>
                  Email: <span className="font-mono text-[#706860]">{editingUser.email}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#706860] mb-1">
                  Select New Role Assignment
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
                  <option value="enterprise_manager">Store Manager (No Buying Costs / Margins)</option>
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
