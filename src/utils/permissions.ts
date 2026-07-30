import { EnterpriseRole, PlatformRole } from '../types/bcos';

export interface RolePermissions {
  workspaceTitle: string; // "Bizzy Enterprise" | "Bizzy Operations" | "Bizzy Inventory" | "Bizzy POS" | "Bizzy Platform"
  allowedTabs: string[];
  canViewBuyingCosts: boolean;
  canViewProfitMargins: boolean;
  canViewFinancials: boolean;
  canCreateProducts: boolean;
  canEditProductPrice: boolean;
  canViewSuppliers: boolean;
  canManageSuppliers: boolean;
  canCreatePO: 'full' | 'approve' | 'request' | 'none';
  canManageEmployees: boolean; // Create/remove employees, change roles
  canViewAllReports: boolean; // Full financial analytics vs operational vs shift-only vs none
  canApproveRefunds: 'full' | 'limited' | 'none';
  canExportData: boolean;
  canChangeSettings: boolean;
}

export function getRolePermissions(role: PlatformRole | EnterpriseRole): RolePermissions {
  if (role === 'platform_superadmin' || role === 'platform_support' || role === 'platform_auditor') {
    return {
      workspaceTitle: 'Bizzy Platform',
      allowedTabs: [
        'pos',
        'kds',
        'delivery',
        'inventory',
        'cash',
        'purchasing',
        'crm',
        'expenses',
        'analytics',
        'employees',
        'hardware',
        'audit',
        'ai_pilot',
      ],
      canViewBuyingCosts: true,
      canViewProfitMargins: true,
      canViewFinancials: true,
      canCreateProducts: true,
      canEditProductPrice: true,
      canViewSuppliers: true,
      canManageSuppliers: true,
      canCreatePO: 'full',
      canManageEmployees: true,
      canViewAllReports: true,
      canApproveRefunds: 'full',
      canExportData: true,
      canChangeSettings: true,
    };
  }

  switch (role) {
    case 'enterprise_owner':
    case 'enterprise_admin':
      return {
        workspaceTitle: 'Bizzy Enterprise',
        allowedTabs: [
          'pos',
          'kds',
          'delivery',
          'inventory',
          'cash',
          'purchasing',
          'crm',
          'expenses',
          'analytics',
          'employees',
          'hardware',
          'audit',
          'ai_pilot',
        ],
        canViewBuyingCosts: true,
        canViewProfitMargins: true,
        canViewFinancials: true,
        canCreateProducts: true,
        canEditProductPrice: true,
        canViewSuppliers: true,
        canManageSuppliers: true,
        canCreatePO: 'full',
        canManageEmployees: true,
        canViewAllReports: true,
        canApproveRefunds: 'full',
        canExportData: true,
        canChangeSettings: true,
      };

    case 'enterprise_manager':
      return {
        workspaceTitle: 'Bizzy Operations',
        allowedTabs: ['pos', 'kds', 'delivery', 'inventory', 'cash', 'crm', 'analytics', 'employees', 'hardware', 'ai_pilot'],
        canViewBuyingCosts: false, // ❌ HIDDEN FOR MANAGER
        canViewProfitMargins: false, // ❌ HIDDEN FOR MANAGER
        canViewFinancials: false, // ❌ HIDDEN FOR MANAGER
        canCreateProducts: false,
        canEditProductPrice: false,
        canViewSuppliers: true,
        canManageSuppliers: false,
        canCreatePO: 'approve',
        canManageEmployees: false, // View attendance/shifts only
        canViewAllReports: false, // Operational reports only
        canApproveRefunds: 'limited',
        canExportData: false,
        canChangeSettings: false,
      };

    case 'enterprise_supply_manager':
      return {
        workspaceTitle: 'Bizzy Inventory',
        allowedTabs: ['inventory', 'purchasing', 'hardware', 'ai_pilot'],
        canViewBuyingCosts: false,
        canViewProfitMargins: false,
        canViewFinancials: false,
        canCreateProducts: false, // Request only
        canEditProductPrice: false,
        canViewSuppliers: true,
        canManageSuppliers: true,
        canCreatePO: 'request',
        canManageEmployees: false,
        canViewAllReports: false,
        canApproveRefunds: 'none',
        canExportData: false,
        canChangeSettings: false,
      };

    case 'enterprise_cashier':
    case 'enterprise_waiter':
    case 'enterprise_kitchen':
    default:
      return {
        workspaceTitle: 'Bizzy POS',
        allowedTabs: ['pos', 'kds', 'crm', 'cash'], // POS sell, customers, my shift / receipts
        canViewBuyingCosts: false,
        canViewProfitMargins: false,
        canViewFinancials: false,
        canCreateProducts: false,
        canEditProductPrice: false,
        canViewSuppliers: false,
        canManageSuppliers: false,
        canCreatePO: 'none',
        canManageEmployees: false,
        canViewAllReports: false,
        canApproveRefunds: 'none',
        canExportData: false,
        canChangeSettings: false,
      };
  }
}
