import {
  Enterprise,
  UserProfile,
  Product,
  TableOrder,
  DeliveryOrder,
  Supplier,
  PurchaseOrder,
  CashShift,
  Customer,
  AuditLog,
  HardwareDevice,
  Transaction,
  Expense,
} from '../types/bcos';

// ==========================================
// INITIAL DATABASE STATE (Clean Production Install)
// ==========================================

export const INITIAL_ENTERPRISES: Enterprise[] = [];

export const INITIAL_USERS: UserProfile[] = [
  // Platform Superadmin (Immutable Root Administrator)
  {
    id: 'user-superadmin',
    name: 'Faith Muthaka',
    email: 'faithmuthaka@gmail.com',
    role: 'platform_superadmin',
    pinCode: '0000',
    enterpriseId: null,
    shiftStatus: 'clocked_in',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  },
];

export const INITIAL_PRODUCTS: Product[] = [];

export const INITIAL_TABLES: TableOrder[] = [];

export const INITIAL_DELIVERIES: DeliveryOrder[] = [];

export const INITIAL_SUPPLIERS: Supplier[] = [];

export const INITIAL_PURCHASE_ORDERS: PurchaseOrder[] = [];

export const INITIAL_CASH_SHIFT: CashShift = {
  id: 'shift-initial',
  registerName: 'Main Cash Register',
  cashierName: 'Faith Muthaka',
  openingFloat: 0,
  cashSales: 0,
  cardSales: 0,
  cashDrops: 0,
  closingCashExpected: 0,
  closingCashActual: null,
  variance: 0,
  status: 'open',
  openedAt: new Date().toISOString(),
};

export const INITIAL_HARDWARE_DEVICES: HardwareDevice[] = [
  {
    id: 'hw-scan-01',
    type: 'barcode_scanner',
    name: 'Zebra DS2208 2D USB Scanner',
    status: 'connected',
    lastPing: 'Just now',
    connectionType: 'usb',
  },
  {
    id: 'hw-print-01',
    type: 'thermal_printer',
    name: 'Epson TM-T88VI Thermal Receipt Printer',
    status: 'connected',
    lastPing: 'Just now',
    connectionType: 'network',
  },
  {
    id: 'hw-draw-01',
    type: 'cash_drawer',
    name: 'APG Heavy Duty 24V Kick Drawer',
    status: 'connected',
    lastPing: 'Just now',
    connectionType: 'usb',
  },
  {
    id: 'hw-term-01',
    type: 'card_terminal',
    name: 'PAX A920 Smart Payment Terminal',
    status: 'connected',
    lastPing: 'Just now',
    connectionType: 'network',
  },
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'aud-sys-01',
    timestamp: new Date().toISOString(),
    actorId: 'user-superadmin',
    actorName: 'Faith Muthaka (Platform Superadmin)',
    actorRole: 'platform_superadmin',
    action: 'SYSTEM_INITIALIZATION',
    module: 'Platform Kernel',
    details: 'Bizzy Commerce OS initialized. Database clean. Root Superadmin faithmuthaka@gmail.com verified.',
    ipAddress: '127.0.0.1',
    severity: 'info',
  },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [];

export const INITIAL_CUSTOMERS: Customer[] = [];

export const INITIAL_EXPENSES: Expense[] = [];

// ==========================================
// PRESET DEMO DATA (Available via Explicit Demo Mode)
// ==========================================

export const PRESET_ENTERPRISES: Enterprise[] = [
  {
    id: 'ent-retail-01',
    name: 'Denlight Mobile & Tech',
    code: 'DEN-2026',
    category: 'retail',
    industry: 'Phones & Accessories',
    status: 'active',
    createdAt: '2026-01-15T08:00:00Z',
    adminEmail: 'faythuthaja@gmail.com',
    storeSettings: {
      taxRate: 8.5,
      currency: 'USD',
      receiptHeader: 'DENLIGHT MOBILE - 104 MARKET ST, SF',
      receiptFooter: 'Thank you for shopping with Denlight! 30-Day Return Policy.',
      allowOfflineSales: true,
    },
  },
  {
    id: 'ent-rest-02',
    name: 'ByteBite Artisan Bistro',
    code: 'BYT-9021',
    category: 'restaurant',
    industry: 'Café & Dining',
    status: 'active',
    createdAt: '2026-02-01T10:30:00Z',
    adminEmail: 'chef@bytebite.io',
    storeSettings: {
      taxRate: 9.0,
      currency: 'USD',
      receiptHeader: 'BYTEBITE BISTRO - TABLE SERVICE & BAR',
      receiptFooter: 'Gratuity not included. Visit us at www.bytebite.io',
      allowOfflineSales: true,
    },
  },
  {
    id: 'ent-deliv-03',
    name: 'SwiftDrop Express Logistics',
    code: 'SWF-5500',
    category: 'delivery',
    industry: 'Last Mile Delivery',
    status: 'active',
    createdAt: '2026-03-10T12:00:00Z',
    adminEmail: 'dispatch@swiftdrop.com',
    storeSettings: {
      taxRate: 7.5,
      currency: 'USD',
      receiptHeader: 'SWIFTDROP EXPRESS - SAME DAY DELIVERY',
      receiptFooter: 'Live route tracking active. Thank you for using SwiftDrop!',
      allowOfflineSales: true,
    },
  },
];

export const PRESET_USERS: UserProfile[] = [
  INITIAL_USERS[0],
  {
    id: 'user-denlight-owner',
    name: 'Dennis Wright',
    email: 'faythuthaja@gmail.com',
    role: 'enterprise_owner',
    pinCode: '1234',
    enterpriseId: 'ent-retail-01',
    shiftStatus: 'clocked_in',
    clockInTime: '2026-07-28T08:00:00Z',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 'user-denlight-mgr',
    name: 'Alex Mercer',
    email: 'manager@denlight.com',
    role: 'enterprise_manager',
    pinCode: '2222',
    enterpriseId: 'ent-retail-01',
    shiftStatus: 'clocked_in',
    clockInTime: '2026-07-28T08:30:00Z',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 'user-denlight-supply',
    name: 'Sarah Connor',
    email: 'supply@denlight.com',
    role: 'enterprise_supply_manager',
    pinCode: '3333',
    enterpriseId: 'ent-retail-01',
    shiftStatus: 'clocked_in',
    clockInTime: '2026-07-28T08:45:00Z',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 'user-denlight-cashier',
    name: 'Maya Lin',
    email: 'maya@denlight.com',
    role: 'enterprise_cashier',
    pinCode: '5555',
    enterpriseId: 'ent-retail-01',
    shiftStatus: 'clocked_in',
    clockInTime: '2026-07-28T08:15:00Z',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  },
  {
    id: 'user-bytebite-mgr',
    name: 'Chef Gordon Santos',
    email: 'chef@bytebite.io',
    role: 'enterprise_manager',
    pinCode: '2222',
    enterpriseId: 'ent-rest-02',
    shiftStatus: 'clocked_in',
    clockInTime: '2026-07-28T09:00:00Z',
  },
  {
    id: 'user-bytebite-waiter',
    name: 'Chloe Bennett',
    email: 'chloe@bytebite.io',
    role: 'enterprise_waiter',
    pinCode: '3333',
    enterpriseId: 'ent-rest-02',
    shiftStatus: 'clocked_in',
    clockInTime: '2026-07-28T10:00:00Z',
  },
];

export const PRESET_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    enterpriseId: 'ent-retail-01',
    sku: 'IP15P-PRO-256',
    barcode: '885909123456',
    name: 'iPhone 15 Pro Max - 256GB Titanium',
    category: 'Smartphones',
    price: 1199.00,
    costPrice: 950.00,
    stockQuantity: 14,
    reorderPoint: 5,
    supplierId: 'sup-apple-01',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=300&q=80',
    unit: 'pcs',
  },
  {
    id: 'prod-02',
    enterpriseId: 'ent-retail-01',
    sku: 'CASE-MAG-CLR',
    barcode: '793573111222',
    name: 'Clear MagSafe Armor Case',
    category: 'Accessories',
    price: 39.99,
    costPrice: 8.50,
    stockQuantity: 42,
    reorderPoint: 15,
    supplierId: 'sup-spigen-02',
    image: 'https://images.unsplash.com/photo-1601593378591-6e3e143f2070?auto=format&fit=crop&w=300&q=80',
    unit: 'pcs',
  },
  {
    id: 'prod-03',
    enterpriseId: 'ent-retail-01',
    sku: 'CHG-65W-GAN',
    barcode: '694181270033',
    name: '65W Dual USB-C GaN Fast Charger',
    category: 'Accessories',
    price: 49.95,
    costPrice: 16.00,
    stockQuantity: 28,
    reorderPoint: 10,
    supplierId: 'sup-anker-03',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=300&q=80',
    unit: 'pcs',
  },
  {
    id: 'prod-rest-101',
    enterpriseId: 'ent-rest-02',
    sku: 'FOOD-TRUFFLE-BURGER',
    barcode: '900000000101',
    name: 'Truffle Wagyu Beef Burger',
    category: 'Main Courses',
    price: 24.50,
    costPrice: 7.80,
    stockQuantity: 60,
    reorderPoint: 15,
    supplierId: 'sup-gourmet-04',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80',
    unit: 'portions',
    modifiers: ['Extra Truffle Mayo', 'Brioche Bun Toast', 'No Onions'],
  },
];

export const PRESET_TABLES: TableOrder[] = [
  {
    id: 'tbl-01',
    tableNumber: 1,
    area: 'Indoor Main',
    seats: 4,
    status: 'occupied',
    guests: 3,
    waiterName: 'Chloe Bennett',
    items: [
      {
        product: PRESET_PRODUCTS[3],
        quantity: 2,
        selectedModifiers: ['Extra Truffle Mayo'],
        discountPercent: 0,
        lineTotal: 49.00,
      },
    ],
    totalAmount: 49.00,
    createdAt: '2026-07-28T11:20:00Z',
  },
];

export const PRESET_DELIVERIES: DeliveryOrder[] = [
  {
    id: 'deliv-8801',
    customerName: 'Sarah Jenkins',
    customerPhone: '+1 (555) 234-5678',
    address: '742 Evergreen Terrace, Suite 4B',
    items: [
      {
        product: PRESET_PRODUCTS[0],
        quantity: 1,
        selectedModifiers: [],
        discountPercent: 0,
        lineTotal: 1199.00,
      },
    ],
    totalAmount: 1199.00,
    deliveryStatus: 'out_for_delivery',
    driverName: 'Dave Miller (Courier #12)',
    etaMinutes: 14,
    createdAt: '2026-07-28T10:45:00Z',
  },
];

export const PRESET_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-apple-01',
    name: 'Apple Direct Distribution',
    contactPerson: 'David Chen',
    phone: '+1 (800) 692-7753',
    email: 'b2b-fulfillment@apple.com',
    category: 'Electronics OEM',
    leadTimeDays: 2,
  },
];

export const PRESET_PURCHASE_ORDERS: PurchaseOrder[] = [
  {
    id: 'po-1001',
    poNumber: 'PO-2026-088',
    supplierId: 'sup-apple-01',
    supplierName: 'Apple Direct Distribution',
    items: [{ productName: 'AirPods Pro (2nd Gen)', quantity: 20, unitCost: 190.00 }],
    totalAmount: 3800.00,
    status: 'sent',
    createdAt: '2026-07-27T14:00:00Z',
    expectedDate: '2026-07-29',
  },
];

export const PRESET_CUSTOMERS: Customer[] = [
  {
    id: 'cust-01',
    name: 'Eleanor Vance',
    phone: '+1 (555) 019-2831',
    email: 'eleanor@vance.org',
    loyaltyPoints: 340,
    totalSpent: 1850.00,
    storeCredit: 25.00,
  },
];

export const PRESET_EXPENSES: Expense[] = [
  {
    id: 'exp-01',
    description: 'Store Thermal Paper Roll Bulk Box',
    category: 'Supplies',
    amount: 45.00,
    loggedBy: 'Dennis Wright',
    timestamp: '2026-07-28T08:30:00Z',
  },
];
