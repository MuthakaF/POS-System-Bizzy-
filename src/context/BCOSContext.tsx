import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AppMode,
  Enterprise,
  UserProfile,
  PlatformRole,
  EnterpriseRole,
  Product,
  CartItem,
  TableOrder,
  KitchenOrderItem,
  DeliveryOrder,
  Transaction,
  Supplier,
  PurchaseOrder,
  CashShift,
  HardwareDevice,
  AuditLog,
  Customer,
  Expense,
  EnterpriseCategory,
} from '../types/bcos';

import {
  INITIAL_ENTERPRISES,
  INITIAL_USERS,
  INITIAL_PRODUCTS,
  INITIAL_TABLES,
  INITIAL_DELIVERIES,
  INITIAL_SUPPLIERS,
  INITIAL_PURCHASE_ORDERS,
  INITIAL_CASH_SHIFT,
  INITIAL_HARDWARE_DEVICES,
  INITIAL_AUDIT_LOGS,
  INITIAL_TRANSACTIONS,
  INITIAL_CUSTOMERS,
  INITIAL_EXPENSES,
  PRESET_ENTERPRISES,
  PRESET_USERS,
  PRESET_PRODUCTS,
  PRESET_TABLES,
  PRESET_DELIVERIES,
  PRESET_SUPPLIERS,
  PRESET_PURCHASE_ORDERS,
  PRESET_CUSTOMERS,
  PRESET_EXPENSES,
} from '../data/initialData';

interface BCOSContextType {
  isAuthenticated: boolean;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  activeEnterprise: Enterprise | null;
  setActiveEnterprise: (ent: Enterprise | null) => void;
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  enterprises: Enterprise[];
  users: UserProfile[];
  products: Product[];
  cart: CartItem[];
  tables: TableOrder[];
  kitchenOrders: KitchenOrderItem[];
  deliveries: DeliveryOrder[];
  transactions: Transaction[];
  suppliers: Supplier[];
  purchaseOrders: PurchaseOrder[];
  cashShift: CashShift;
  hardwareDevices: HardwareDevice[];
  auditLogs: AuditLog[];
  customers: Customer[];
  expenses: Expense[];
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  offlineSyncQueue: Transaction[];

  // Cart & POS Actions
  addToCart: (product: Product, quantity?: number, selectedModifiers?: string[], discountPercent?: number, notes?: string) => void;
  updateCartQuantity: (index: number, quantity: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  processSale: (paymentMethod: 'cash' | 'card' | 'wallet' | 'store_credit' | 'split', customDiscount?: number) => Transaction;
  processRefund: (transactionId: string) => void;

  // Staff & Timeclock
  clockInUser: (pin: string) => boolean;
  clockOutUser: () => void;
  addEmployee: (data: { name: string; email: string; role: PlatformRole | EnterpriseRole; pinCode?: string }) => UserProfile;
  updateEmployeeRole: (userId: string, newRole: PlatformRole | EnterpriseRole) => void;
  removeEmployee: (userId: string) => void;
  switchUserRole: (newRole: PlatformRole | EnterpriseRole) => void;

  // Restaurant Workflow
  updateTableStatus: (tableId: string, status: TableOrder['status'], guests?: number) => void;
  addTableOrderItem: (tableId: string, product: Product, modifiers: string[]) => void;
  fireTableOrderToKitchen: (tableId: string) => void;
  updateKitchenItemStatus: (itemId: string, status: KitchenOrderItem['status']) => void;

  // Delivery Workflow
  updateDeliveryStatus: (deliveryId: string, status: DeliveryOrder['deliveryStatus'], driverName?: string) => void;

  // Inventory & Purchasing
  addProduct: (productData: Omit<Product, 'id' | 'enterpriseId'>) => void;
  updateProductStock: (productId: string, newQuantity: number) => void;
  createPurchaseOrder: (supplierId: string, items: { productName: string; quantity: number; unitCost: number }[]) => void;
  receivePurchaseOrder: (poId: string) => void;

  // Cash & Expenses
  recordCashDrop: (amount: number) => void;
  closeCashShift: (actualCash: number) => void;
  addExpense: (description: string, category: Expense['category'], amount: number) => void;

  // CRM & Enterprise Admin
  addCustomer: (name: string, phone: string, email: string) => void;
  createEnterpriseOnboarding: (data: { name: string; category: EnterpriseCategory; industry: string; adminEmail: string }) => Enterprise;
  triggerManualSync: () => void;
  testHardwarePing: (deviceId: string) => void;
  addAuditLog: (action: string, module: string, details: string, severity?: 'info' | 'warning' | 'critical') => void;

  // Reset & Presets
  resetToFirstInstallCleanSlate: () => void;
  loadPresetEnterprise: (enterpriseId: string) => void;

  // Account Activation & Login
  findUserByEmail: (email: string) => UserProfile | null;
  activateUserCredentials: (email: string, fullName: string, pass: string) => boolean;
}

const BCOSContext = createContext<BCOSContextType | undefined>(undefined);

export const BCOSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [appMode, setAppMode] = useState<AppMode>('platform');
  const [enterprises, setEnterprises] = useState<Enterprise[]>(INITIAL_ENTERPRISES);
  const [activeEnterprise, setActiveEnterprise] = useState<Enterprise | null>(null);
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USERS[0]); // Default Dennis (Retail Owner)

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [tables, setTables] = useState<TableOrder[]>(INITIAL_TABLES);
  const [kitchenOrders, setKitchenOrders] = useState<KitchenOrderItem[]>([]);
  const [deliveries, setDeliveries] = useState<DeliveryOrder[]>(INITIAL_DELIVERIES);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(INITIAL_PURCHASE_ORDERS);
  const [cashShift, setCashShift] = useState<CashShift>(INITIAL_CASH_SHIFT);
  const [hardwareDevices, setHardwareDevices] = useState<HardwareDevice[]>(INITIAL_HARDWARE_DEVICES);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);

  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [offlineSyncQueue, setOfflineSyncQueue] = useState<Transaction[]>([]);

  // Filter products by active enterprise
  const enterpriseProducts = activeEnterprise
    ? products.filter((p) => p.enterpriseId === activeEnterprise.id)
    : products;

  // Helper for Zero Trust Audit Logging
  const addAuditLog = (action: string, module: string, details: string, severity: 'info' | 'warning' | 'critical' = 'info') => {
    const newLog: AuditLog = {
      id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      actorId: currentUser.id,
      actorName: currentUser.name,
      actorRole: currentUser.role,
      action,
      module,
      details,
      ipAddress: '192.168.1.108 (Node Container)',
      severity,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Cart Operations
  const addToCart = (
    product: Product,
    quantity = 1,
    selectedModifiers: string[] = [],
    discountPercent = 0,
    notes = ''
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && JSON.stringify(item.selectedModifiers) === JSON.stringify(selectedModifiers)
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        const lineTotal = newQty * product.price * (1 - discountPercent / 100);
        updated[existingIndex] = { ...updated[existingIndex], quantity: newQty, lineTotal };
        return updated;
      } else {
        const lineTotal = quantity * product.price * (1 - discountPercent / 100);
        return [...prev, { product, quantity, selectedModifiers, discountPercent, lineTotal, notes }];
      }
    });
  };

  const updateCartQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    setCart((prev) => {
      const updated = [...prev];
      const item = updated[index];
      const lineTotal = quantity * item.product.price * (1 - item.discountPercent / 100);
      updated[index] = { ...item, quantity, lineTotal };
      return updated;
    });
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const clearCart = () => setCart([]);

  // Process POS Sale
  const processSale = (
    paymentMethod: 'cash' | 'card' | 'wallet' | 'store_credit' | 'split',
    customDiscount = 0
  ): Transaction => {
    const subtotal = cart.reduce((acc, item) => acc + item.lineTotal, 0);
    const discountAmount = (subtotal * customDiscount) / 100;
    const netSubtotal = subtotal - discountAmount;
    const taxRate = activeEnterprise?.storeSettings.taxRate || 8.5;
    const taxAmount = (netSubtotal * taxRate) / 100;
    const total = netSubtotal + taxAmount;

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      enterpriseId: activeEnterprise?.id || 'ent-retail-01',
      receiptNumber: `REC-${Math.floor(1000 + Math.random() * 9000)}`,
      cashierName: currentUser.name,
      items: [...cart],
      subtotal,
      taxAmount,
      discountAmount,
      total,
      paymentMethod,
      status: 'completed',
      offlineSynced: !isOffline,
      hashSignature: `bcos-sha256-${Math.random().toString(36).substring(2, 9)}`,
      timestamp: new Date().toISOString(),
    };

    // Update stock levels
    setProducts((prev) =>
      prev.map((prod) => {
        const cartMatch = cart.find((c) => c.product.id === prod.id);
        if (cartMatch) {
          return { ...prod, stockQuantity: Math.max(0, prod.stockQuantity - cartMatch.quantity) };
        }
        return prod;
      })
    );

    // Update Cash Shift if cash sale
    if (paymentMethod === 'cash' || paymentMethod === 'split') {
      setCashShift((prev) => ({
        ...prev,
        cashSales: prev.cashSales + total,
        closingCashExpected: prev.closingCashExpected + total,
      }));
    } else if (paymentMethod === 'card') {
      setCashShift((prev) => ({
        ...prev,
        cardSales: prev.cardSales + total,
      }));
    }

    setTransactions((prev) => [newTx, ...prev]);

    if (isOffline) {
      setOfflineSyncQueue((prev) => [...prev, newTx]);
    }

    addAuditLog('POS_TRANSACTION', 'Point of Sale', `Completed sale ${newTx.receiptNumber} for $${total.toFixed(2)} via ${paymentMethod.toUpperCase()}`);

    clearCart();
    return newTx;
  };

  const processRefund = (transactionId: string) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === transactionId ? { ...tx, status: 'refunded' as const } : tx))
    );
    addAuditLog('TRANSACTION_REFUND', 'POS / Finance', `Refunded transaction ${transactionId}`, 'warning');
  };

  // Staff Timeclock
  const clockInUser = (pin: string): boolean => {
    const matchedUser = users.find((u) => u.pinCode === pin);
    if (matchedUser) {
      setCurrentUser({ ...matchedUser, shiftStatus: 'clocked_in', clockInTime: new Date().toISOString() });
      addAuditLog('CLOCK_IN', 'Employee Timeclock', `Staff ${matchedUser.name} clocked in.`);
      return true;
    }
    return false;
  };

  const clockOutUser = () => {
    addAuditLog('CLOCK_OUT', 'Employee Timeclock', `Staff ${currentUser.name} clocked out.`);
    setCurrentUser((prev) => ({ ...prev, shiftStatus: 'clocked_out' }));
  };

  const addEmployee = (data: {
    name: string;
    email: string;
    role: PlatformRole | EnterpriseRole;
    pinCode?: string;
  }): UserProfile => {
    const generatedPin = data.pinCode && data.pinCode.trim() ? data.pinCode.trim() : Math.floor(1000 + Math.random() * 9000).toString();
    const newEmp: UserProfile = {
      id: `user-emp-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      role: data.role,
      pinCode: generatedPin,
      enterpriseId: activeEnterprise?.id || null,
      shiftStatus: 'clocked_out',
    };

    setUsers((prev) => [...prev, newEmp]);
    addAuditLog(
      'EMPLOYEE_ONBOARDED',
      'Staff Management',
      `Admin ${currentUser.name} onboarded employee ${newEmp.name} (${newEmp.email}) as ${newEmp.role.replace('enterprise_', '').toUpperCase()} (PIN: ${newEmp.pinCode})`
    );
    return newEmp;
  };

  const updateEmployeeRole = (userId: string, newRole: PlatformRole | EnterpriseRole) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          addAuditLog(
            'EMPLOYEE_ROLE_UPDATED',
            'Staff Management',
            `Updated role for ${u.name} (${u.email}) to ${newRole.replace('enterprise_', '').toUpperCase()}`
          );
          return { ...u, role: newRole };
        }
        return u;
      })
    );
    if (currentUser.id === userId) {
      setCurrentUser((prev) => ({ ...prev, role: newRole }));
    }
  };

  const removeEmployee = (userId: string) => {
    const targetUser = users.find((u) => u.id === userId);
    if (targetUser) {
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      addAuditLog(
        'EMPLOYEE_REMOVED',
        'Staff Management',
        `Deactivated staff member ${targetUser.name} (${targetUser.email})`,
        'warning'
      );
    }
  };

  const switchUserRole = (newRole: PlatformRole | EnterpriseRole) => {
    setCurrentUser((prev) => ({ ...prev, role: newRole }));
    addAuditLog('ROLE_SWITCH', 'Security Context', `Switched active user role to ${newRole}`);
  };

  // Restaurant Workflow
  const updateTableStatus = (tableId: string, status: TableOrder['status'], guests?: number) => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableId ? { ...t, status, guests: guests !== undefined ? guests : t.guests } : t
      )
    );
    addAuditLog('TABLE_STATUS_UPDATE', 'Restaurant', `Table ${tableId} updated to ${status.toUpperCase()}`);
  };

  const addTableOrderItem = (tableId: string, product: Product, modifiers: string[]) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === tableId) {
          const lineTotal = product.price;
          const newItem: CartItem = {
            product,
            quantity: 1,
            selectedModifiers: modifiers,
            discountPercent: 0,
            lineTotal,
          };
          const updatedItems = [...t.items, newItem];
          const newTotal = updatedItems.reduce((acc, i) => acc + i.lineTotal, 0);
          return { ...t, items: updatedItems, totalAmount: newTotal, status: 'occupied' };
        }
        return t;
      })
    );
  };

  const fireTableOrderToKitchen = (tableId: string) => {
    const targetTable = tables.find((t) => t.id === tableId);
    if (!targetTable || targetTable.items.length === 0) return;

    const newKitchenItems: KitchenOrderItem[] = targetTable.items.map((item) => ({
      id: `kitch-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      tableNumber: targetTable.tableNumber,
      orderId: targetTable.id,
      itemName: item.product.name,
      quantity: item.quantity,
      modifiers: item.selectedModifiers,
      status: 'queued',
      createdAt: new Date().toISOString(),
    }));

    setKitchenOrders((prev) => [...prev, ...newKitchenItems]);
    addAuditLog('KITCHEN_ORDER_FIRED', 'Restaurant KDS', `Fired ${newKitchenItems.length} items to kitchen for Table ${targetTable.tableNumber}`);
  };

  const updateKitchenItemStatus = (itemId: string, status: KitchenOrderItem['status']) => {
    setKitchenOrders((prev) =>
      prev.map((k) => (k.id === itemId ? { ...k, status } : k))
    );
  };

  // Delivery Workflow
  const updateDeliveryStatus = (deliveryId: string, status: DeliveryOrder['deliveryStatus'], driverName?: string) => {
    setDeliveries((prev) =>
      prev.map((d) =>
        d.id === deliveryId
          ? { ...d, deliveryStatus: status, driverName: driverName || d.driverName }
          : d
      )
    );
    addAuditLog('DELIVERY_STATUS_UPDATE', 'Delivery Dispatch', `Delivery ${deliveryId} updated to ${status.toUpperCase()}`);
  };

  // Inventory & Purchasing
  const addProduct = (productData: Omit<Product, 'id' | 'enterpriseId'>) => {
    const newProd: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      enterpriseId: activeEnterprise?.id || 'ent-retail-01',
    };
    setProducts((prev) => [newProd, ...prev]);
    addAuditLog('PRODUCT_CREATED', 'Inventory', `Created product ${newProd.name} (SKU: ${newProd.sku})`);
  };

  const updateProductStock = (productId: string, newQuantity: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stockQuantity: newQuantity } : p))
    );
    addAuditLog('STOCK_ADJUSTMENT', 'Inventory', `Adjusted stock for product ID ${productId} to ${newQuantity}`);
  };

  const createPurchaseOrder = (supplierId: string, items: { productName: string; quantity: number; unitCost: number }[]) => {
    const supplier = suppliers.find((s) => s.id === supplierId);
    const totalAmount = items.reduce((acc, i) => acc + i.quantity * i.unitCost, 0);
    const newPO: PurchaseOrder = {
      id: `po-${Date.now()}`,
      poNumber: `PO-2026-${Math.floor(100 + Math.random() * 900)}`,
      supplierId,
      supplierName: supplier?.name || 'Primary Vendor',
      items,
      totalAmount,
      status: 'sent',
      createdAt: new Date().toISOString(),
      expectedDate: new Date(Date.now() + (supplier?.leadTimeDays || 2) * 86400000).toISOString().split('T')[0],
    };
    setPurchaseOrders((prev) => [newPO, ...prev]);
    addAuditLog('PURCHASE_ORDER_SENT', 'Purchasing', `Created and sent ${newPO.poNumber} to ${newPO.supplierName}`);
  };

  const receivePurchaseOrder = (poId: string) => {
    const po = purchaseOrders.find((p) => p.id === poId);
    if (!po) return;

    setPurchaseOrders((prev) =>
      prev.map((p) => (p.id === poId ? { ...p, status: 'received' as const } : p))
    );

    // Auto-restock stock quantities
    setProducts((prev) =>
      prev.map((p) => {
        const poMatch = po.items.find((item) => item.productName === p.name);
        if (poMatch) {
          return { ...p, stockQuantity: p.stockQuantity + poMatch.quantity };
        }
        return p;
      })
    );

    addAuditLog('PURCHASE_ORDER_RECEIVED', 'Purchasing', `Received shipment for ${po.poNumber}. Inventory quantities auto-restocked.`);
  };

  // Cash Shift
  const recordCashDrop = (amount: number) => {
    setCashShift((prev) => ({
      ...prev,
      cashDrops: prev.cashDrops + amount,
      closingCashExpected: prev.closingCashExpected - amount,
    }));
    addAuditLog('CASH_DROP', 'Cash Management', `Safe cash drop of $${amount.toFixed(2)} recorded by ${currentUser.name}`);
  };

  const closeCashShift = (actualCash: number) => {
    const variance = actualCash - cashShift.closingCashExpected;
    setCashShift((prev) => ({
      ...prev,
      closingCashActual: actualCash,
      variance,
      status: 'closed',
      closedAt: new Date().toISOString(),
    }));
    addAuditLog(
      'SHIFT_CLOSE_RECONCILIATION',
      'Cash Management',
      `Shift closed. Expected: $${cashShift.closingCashExpected.toFixed(2)}, Actual: $${actualCash.toFixed(2)}, Variance: $${variance.toFixed(2)}`,
      Math.abs(variance) > 5 ? 'warning' : 'info'
    );
  };

  const addExpense = (description: string, category: Expense['category'], amount: number) => {
    const newExp: Expense = {
      id: `exp-${Date.now()}`,
      description,
      category,
      amount,
      loggedBy: currentUser.name,
      timestamp: new Date().toISOString(),
    };
    setExpenses((prev) => [newExp, ...prev]);
    addAuditLog('EXPENSE_LOGGED', 'Finance', `Expense logged: ${description} ($${amount.toFixed(2)})`);
  };

  const addCustomer = (name: string, phone: string, email: string) => {
    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      name,
      phone,
      email,
      loyaltyPoints: 50,
      totalSpent: 0,
      storeCredit: 0,
    };
    setCustomers((prev) => [newCust, ...prev]);
    addAuditLog('CUSTOMER_CREATED', 'CRM', `Added customer ${name}`);
  };

  const createEnterpriseOnboarding = (data: {
    name: string;
    category: EnterpriseCategory;
    industry: string;
    adminEmail: string;
  }): Enterprise => {
    const newEnt: Enterprise = {
      id: `ent-${data.category}-${Date.now()}`,
      name: data.name,
      code: `${data.name.substring(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      category: data.category,
      industry: data.industry,
      status: 'active',
      createdAt: new Date().toISOString(),
      adminEmail: data.adminEmail,
      storeSettings: {
        taxRate: 8.5,
        currency: 'USD',
        receiptHeader: `${data.name.toUpperCase()} - BCOS ENTERPRISE`,
        receiptFooter: 'Thank you for your business!',
        allowOfflineSales: true,
      },
    };

    setEnterprises((prev) => [...prev, newEnt]);

    // Create initial admin user
    const newAdmin: UserProfile = {
      id: `user-${Date.now()}`,
      name: `Admin (${data.name})`,
      email: data.adminEmail,
      role: 'enterprise_admin',
      pinCode: '1111',
      enterpriseId: newEnt.id,
      shiftStatus: 'clocked_in',
      clockInTime: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newAdmin]);

    addAuditLog('ENTERPRISE_ONBOARDED', 'SaaS Platform Admin', `Platform Superadmin created enterprise "${data.name}" (${data.category}) assigned to ${data.adminEmail}`);

    return newEnt;
  };

  const triggerManualSync = () => {
    setIsOffline(false);
    setTransactions((prev) => prev.map((t) => ({ ...t, offlineSynced: true })));
    setOfflineSyncQueue([]);
    addAuditLog('OFFLINE_SYNC_COMPLETED', 'Sync Engine', `Force synced offline queue to cloud ledger.`);
  };

  const testHardwarePing = (deviceId: string) => {
    setHardwareDevices((prev) =>
      prev.map((h) =>
        h.id === deviceId
          ? { ...h, status: 'connected' as const, lastPing: new Date().toLocaleTimeString() }
          : h
      )
    );
    addAuditLog('HARDWARE_TEST', 'Hardware Manager', `Pinged hardware device ID ${deviceId}`);
  };

  const findUserByEmail = (emailInput: string): UserProfile | null => {
    const normalized = emailInput.trim().toLowerCase();
    let found = users.find((u) => u.email.toLowerCase() === normalized);
    if (!found) {
      found = PRESET_USERS.find((u) => u.email.toLowerCase() === normalized);
    }
    if (!found) {
      found = INITIAL_USERS.find((u) => u.email.toLowerCase() === normalized);
    }
    return found || null;
  };

  const activateUserCredentials = (emailInput: string, fullName: string, pass: string): boolean => {
    const normalized = emailInput.trim().toLowerCase();
    const existing = findUserByEmail(normalized);
    if (!existing) return false;

    const updatedUser: UserProfile = {
      ...existing,
      name: fullName.trim() || existing.name,
      password: pass,
      isPasswordSet: true,
    };

    setUsers((prev) => {
      const idx = prev.findIndex((u) => u.email.toLowerCase() === normalized);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = updatedUser;
        return copy;
      }
      return [...prev, updatedUser];
    });

    let matchedEnterprise: Enterprise | null = null;
    if (updatedUser.enterpriseId) {
      matchedEnterprise =
        enterprises.find((e) => e.id === updatedUser.enterpriseId) ||
        PRESET_ENTERPRISES.find((e) => e.id === updatedUser.enterpriseId) ||
        null;
      if (matchedEnterprise && !enterprises.some((e) => e.id === matchedEnterprise?.id)) {
        setEnterprises(PRESET_ENTERPRISES);
      }
    }

    setCurrentUser(updatedUser);
    setIsAuthenticated(true);

    if (updatedUser.role === 'platform_superadmin' || !updatedUser.enterpriseId) {
      setAppMode('platform');
      setActiveEnterprise(null);
    } else {
      setAppMode('enterprise');
      if (matchedEnterprise) {
        setActiveEnterprise(matchedEnterprise);
      } else if (enterprises.length > 0) {
        setActiveEnterprise(enterprises[0]);
      }
    }

    addAuditLog(
      'ACCOUNT_ACTIVATED',
      'Authentication',
      `User ${normalized} set password and activated account as "${updatedUser.name}".`
    );
    return true;
  };

  const login = (email: string, pass: string): boolean => {
    const normalized = email.trim().toLowerCase();
    
    // Check registered user records
    let matchedUser = users.find((u) => u.email.toLowerCase() === normalized);
    let matchedEnterprise: Enterprise | null = null;

    if (matchedUser) {
      if (matchedUser.enterpriseId) {
        matchedEnterprise = enterprises.find((e) => e.id === matchedUser?.enterpriseId) || null;
      }
    } else {
      // Search in preset users
      matchedUser = PRESET_USERS.find((u) => u.email.toLowerCase() === normalized);
      if (matchedUser && matchedUser.enterpriseId) {
        setEnterprises(PRESET_ENTERPRISES);
        setUsers(PRESET_USERS);
        setProducts(PRESET_PRODUCTS);
        setTables(PRESET_TABLES);
        setDeliveries(PRESET_DELIVERIES);
        setSuppliers(PRESET_SUPPLIERS);
        setPurchaseOrders(PRESET_PURCHASE_ORDERS);
        setCustomers(PRESET_CUSTOMERS);
        setExpenses(PRESET_EXPENSES);
        
        matchedEnterprise = PRESET_ENTERPRISES.find((e) => e.id === matchedUser?.enterpriseId) || PRESET_ENTERPRISES[0];
      }
    }

    if (!matchedUser && normalized === 'faithmuthaka@gmail.com') {
      matchedUser = INITIAL_USERS[0];
    }

    if (matchedUser) {
      // Strict password verification:
      // If user has set a password, input pass MUST match matchedUser.password exactly!
      if (matchedUser.isPasswordSet && matchedUser.password) {
        if (matchedUser.password !== pass) {
          return false;
        }
      } else if (matchedUser.password) {
        if (matchedUser.password !== pass) {
          return false;
        }
      }

      setCurrentUser(matchedUser);
      setIsAuthenticated(true);

      if (matchedUser.role === 'platform_superadmin' || !matchedUser.enterpriseId) {
        setAppMode('platform');
        setActiveEnterprise(null);
      } else {
        setAppMode('enterprise');
        if (matchedEnterprise) {
          setActiveEnterprise(matchedEnterprise);
        } else if (enterprises.length > 0) {
          setActiveEnterprise(enterprises[0]);
        }
      }

      addAuditLog(
        'PLATFORM_LOGIN',
        'Authentication',
        `User ${matchedUser.email} authenticated into ${matchedEnterprise?.name || 'Platform Admin'}.`
      );
      return true;
    }

    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAppMode('platform');
    addAuditLog('PLATFORM_LOGOUT', 'Authentication', `User ${currentUser.email} logged out.`);
  };

  const resetToFirstInstallCleanSlate = () => {
    setEnterprises([]);
    setActiveEnterprise(null);
    setUsers([INITIAL_USERS[0]]); // Only Platform Superadmin
    setCurrentUser(INITIAL_USERS[0]);
    setAppMode('platform');
    setProducts([]);
    setCart([]);
    setTables([]);
    setKitchenOrders([]);
    setDeliveries([]);
    setTransactions([]);
    setSuppliers([]);
    setPurchaseOrders([]);
    setHardwareDevices(INITIAL_HARDWARE_DEVICES);
    setCustomers([]);
    setExpenses([]);
    setAuditLogs([
      {
        id: `aud-${Date.now()}`,
        timestamp: new Date().toISOString(),
        actorId: 'user-superadmin',
        actorName: 'Faith Muthaka (Platform Superadmin)',
        actorRole: 'platform_superadmin',
        action: 'PLATFORM_CLEAN_INSTALL',
        module: 'System Lifecycle',
        details: 'Database reset to clean installation state. Only faithmuthaka@gmail.com Superadmin user active.',
        ipAddress: '127.0.0.1',
        severity: 'warning',
      },
    ]);
  };

  const loadPresetEnterprise = (enterpriseId: string) => {
    setEnterprises(PRESET_ENTERPRISES);
    setUsers(PRESET_USERS);
    setProducts(PRESET_PRODUCTS);
    setTables(PRESET_TABLES);
    setDeliveries(PRESET_DELIVERIES);
    setSuppliers(PRESET_SUPPLIERS);
    setPurchaseOrders(PRESET_PURCHASE_ORDERS);
    setCustomers(PRESET_CUSTOMERS);
    setExpenses(PRESET_EXPENSES);

    const targetEnt = PRESET_ENTERPRISES.find((e) => e.id === enterpriseId) || PRESET_ENTERPRISES[0];
    setActiveEnterprise(targetEnt);
    const targetUser = PRESET_USERS.find((u) => u.enterpriseId === targetEnt.id) || PRESET_USERS[1];
    setCurrentUser(targetUser);
    setAppMode('enterprise');
    addAuditLog('ENTERPRISE_PRESET_LOADED', 'Workspace', `Switched active enterprise to ${targetEnt.name}`);
  };

  return (
    <BCOSContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        appMode,
        setAppMode,
        activeEnterprise,
        setActiveEnterprise,
        currentUser,
        setCurrentUser,
        enterprises,
        users,
        products: enterpriseProducts,
        cart,
        tables,
        kitchenOrders,
        deliveries,
        transactions,
        suppliers,
        purchaseOrders,
        cashShift,
        hardwareDevices,
        auditLogs,
        customers,
        expenses,
        isOffline,
        setIsOffline,
        offlineSyncQueue,

        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        processSale,
        processRefund,

        clockInUser,
        clockOutUser,
        addEmployee,
        updateEmployeeRole,
        removeEmployee,
        switchUserRole,

        updateTableStatus,
        addTableOrderItem,
        fireTableOrderToKitchen,
        updateKitchenItemStatus,

        updateDeliveryStatus,

        addProduct,
        updateProductStock,
        createPurchaseOrder,
        receivePurchaseOrder,

        recordCashDrop,
        closeCashShift,
        addExpense,

        addCustomer,
        createEnterpriseOnboarding,
        triggerManualSync,
        testHardwarePing,
        addAuditLog,

        resetToFirstInstallCleanSlate,
        loadPresetEnterprise,
        findUserByEmail,
        activateUserCredentials,
      }}
    >
      {children}
    </BCOSContext.Provider>
  );
};

export const useBCOS = () => {
  const context = useContext(BCOSContext);
  if (!context) {
    throw new Error('useBCOS must be used within a BCOSProvider');
  }
  return context;
};
