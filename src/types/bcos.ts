export type AppMode = 'platform' | 'enterprise';

export type EnterpriseCategory = 'retail' | 'restaurant' | 'delivery' | 'supermarket' | 'hardware' | 'electronics';

export type PlatformRole = 'platform_superadmin' | 'platform_support' | 'platform_auditor';

export type EnterpriseRole = 
  | 'enterprise_owner' 
  | 'enterprise_admin' 
  | 'enterprise_manager' 
  | 'enterprise_cashier' 
  | 'enterprise_supply_manager' 
  | 'enterprise_waiter' 
  | 'enterprise_kitchen';

export interface Enterprise {
  id: string;
  name: string;
  code: string;
  category: EnterpriseCategory;
  industry: string;
  status: 'active' | 'suspended' | 'provisioning';
  createdAt: string;
  adminEmail: string;
  storeSettings: {
    taxRate: number;
    currency: string;
    receiptHeader: string;
    receiptFooter: string;
    allowOfflineSales: boolean;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: PlatformRole | EnterpriseRole;
  pinCode: string;
  password?: string;
  isPasswordSet?: boolean;
  enterpriseId: string | null;
  shiftStatus: 'clocked_in' | 'clocked_out';
  clockInTime?: string;
  avatar?: string;
}

export interface Product {
  id: string;
  enterpriseId: string;
  sku: string;
  barcode: string;
  name: string;
  category: string;
  price: number;
  costPrice: number;
  stockQuantity: number;
  reorderPoint: number;
  supplierId: string;
  image: string;
  unit: string;
  modifiers?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedModifiers: string[];
  discountPercent: number;
  lineTotal: number;
  notes?: string;
}

export interface TableOrder {
  id: string;
  tableNumber: number;
  area: 'Indoor Main' | 'Patio Garden' | 'VIP Lounge' | 'Bar Counter';
  seats: number;
  status: 'available' | 'occupied' | 'billing' | 'reserved' | 'dirty';
  guests: number;
  waiterName?: string;
  items: CartItem[];
  totalAmount: number;
  createdAt: string;
}

export interface KitchenOrderItem {
  id: string;
  tableNumber?: number;
  orderId: string;
  itemName: string;
  quantity: number;
  modifiers: string[];
  status: 'queued' | 'preparing' | 'ready' | 'served';
  notes?: string;
  createdAt: string;
}

export interface DeliveryOrder {
  id: string;
  customerName: string;
  customerPhone: string;
  address: string;
  items: CartItem[];
  totalAmount: number;
  deliveryStatus: 'unassigned' | 'preparing' | 'dispatched' | 'out_for_delivery' | 'delivered';
  driverName?: string;
  etaMinutes: number;
  createdAt: string;
}

export interface Transaction {
  id: string;
  enterpriseId: string;
  receiptNumber: string;
  cashierName: string;
  items: CartItem[];
  subtotal: number;
  taxAmount: number;
  discountAmount: number;
  total: number;
  paymentMethod: 'cash' | 'card' | 'wallet' | 'store_credit' | 'split';
  status: 'completed' | 'refunded' | 'voided';
  offlineSynced: boolean;
  hashSignature: string;
  timestamp: string;
}

export interface CashShift {
  id: string;
  registerName: string;
  cashierName: string;
  openingFloat: number;
  cashSales: number;
  cardSales: number;
  cashDrops: number;
  closingCashExpected: number;
  closingCashActual: number | null;
  variance: number;
  status: 'open' | 'reconciling' | 'closed';
  openedAt: string;
  closedAt?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  category: string;
  leadTimeDays: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  items: { productName: string; quantity: number; unitCost: number }[];
  totalAmount: number;
  status: 'draft' | 'sent' | 'received' | 'paid';
  createdAt: string;
  expectedDate: string;
}

export interface Expense {
  id: string;
  description: string;
  category: 'Utilities' | 'Rent' | 'Maintenance' | 'Logistics' | 'Staff Perks' | 'Supplies';
  amount: number;
  loggedBy: string;
  timestamp: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  loyaltyPoints: number;
  totalSpent: number;
  storeCredit: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actorId: string;
  actorName: string;
  actorRole: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface HardwareDevice {
  id: string;
  type: 'barcode_scanner' | 'thermal_printer' | 'cash_drawer' | 'card_terminal';
  name: string;
  status: 'connected' | 'disconnected' | 'warning';
  lastPing: string;
  connectionType: 'usb' | 'network' | 'bluetooth';
}
