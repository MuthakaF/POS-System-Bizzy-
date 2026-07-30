import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { Product, Transaction } from '../types/bcos';
import {
  Search,
  Barcode,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Banknote,
  Smartphone,
  Tag,
  Printer,
  CheckCircle2,
  X,
  RotateCcw,
  User,
  Zap,
} from 'lucide-react';

export const RetailPOS: React.FC = () => {
  const {
    products,
    cart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    processSale,
    activeEnterprise,
    currentUser,
    customers,
  } = useBCOS();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [barcodeInput, setBarcodeInput] = useState('');

  // Payment Modal States
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'wallet' | 'store_credit'>('card');
  const [cashTendered, setCashTendered] = useState<string>('100');
  const [customDiscount, setCustomDiscount] = useState<number>(0);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('');

  // Receipt Modal State
  const [completedTx, setCompletedTx] = useState<Transaction | null>(null);

  // Categories
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  // Filtered Products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery);
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Barcode Scanner Handler
  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput.trim()) return;

    const matchedProduct = products.find((p) => p.barcode === barcodeInput.trim() || p.sku === barcodeInput.trim());
    if (matchedProduct) {
      addToCart(matchedProduct);
      setBarcodeInput('');
    } else {
      alert(`No product found matching barcode/SKU: ${barcodeInput}`);
    }
  };

  // Subtotal & Calculations
  const subtotal = cart.reduce((acc, item) => acc + item.lineTotal, 0);
  const discountAmount = (subtotal * customDiscount) / 100;
  const netSubtotal = subtotal - discountAmount;
  const taxRate = activeEnterprise?.storeSettings.taxRate || 8.5;
  const taxAmount = (netSubtotal * taxRate) / 100;
  const grandTotal = netSubtotal + taxAmount;

  const cashChange = Math.max(0, parseFloat(cashTendered || '0') - grandTotal);

  const handleCompleteSale = () => {
    const tx = processSale(paymentMethod, customDiscount);
    setCompletedTx(tx);
    setShowPaymentModal(false);
  };

  return (
    <div className="h-[calc(100vh-105px)] flex flex-col lg:flex-row bg-[#FDFCFB] text-[#3C3833] overflow-hidden">
      {/* Left Column: Barcode Scanner & Product Catalog */}
      <div className="flex-1 flex flex-col p-4 space-y-4 overflow-y-auto">
        {/* Top Controls: Barcode Simulator & Search */}
        <div className="bg-[#F5F2F0] border border-[#E8E2DD] rounded-2xl p-3.5 space-y-3 shadow-sm">
          <form onSubmit={handleBarcodeSubmit} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Barcode className="w-5 h-5 absolute left-3.5 top-2.5 text-[#4A5D4E]" />
              <input
                type="text"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                placeholder="Scan or type Barcode / SKU (e.g. 885909123456)..."
                className="w-full bg-white border border-[#E8E2DD] rounded-xl pl-11 pr-4 py-2 text-xs font-mono text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
              />
            </div>

            <button
              type="submit"
              className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-4 py-2 rounded-xl transition-all shrink-0 flex items-center gap-1.5 shadow-sm"
            >
              <Zap className="w-3.5 h-3.5 text-amber-200" />
              <span>Scan Item</span>
            </button>
          </form>

          {/* Quick Barcode Scanner Test Pills */}
          <div className="flex items-center gap-2 overflow-x-auto text-[11px] no-scrollbar">
            <span className="text-[#8C847C] font-bold shrink-0">Quick Scan:</span>
            {products.slice(0, 4).map((prod) => (
              <button
                key={prod.id}
                onClick={() => addToCart(prod)}
                className="bg-white hover:bg-[#EBE7E4] px-2.5 py-1 rounded-lg border border-[#E8E2DD] text-[#3C3833] shrink-0 font-mono text-[10px] flex items-center gap-1 shadow-sm"
              >
                <span>{prod.name.split(' ')[0]}</span>
                <span className="text-[#4A5D4E] font-bold">({prod.barcode.substring(0, 5)}...)</span>
              </button>
            ))}
          </div>

          {/* Search Bar & Category Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1 border-t border-[#E8E2DD]">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#8C847C]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-white border border-[#E8E2DD] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#4A5D4E] text-[#FDFCFB] shadow-sm'
                      : 'bg-white text-[#706860] border border-[#E8E2DD] hover:text-[#2C2A26] hover:bg-[#EBE7E4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Catalog Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredProducts.map((product) => {
            const isLowStock = product.stockQuantity <= product.reorderPoint;

            return (
              <div
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white border border-[#E8E2DD] hover:border-[#4A5D4E] rounded-2xl p-3 flex flex-col justify-between cursor-pointer transition-all hover:scale-[1.01] shadow-sm group relative overflow-hidden"
              >
                {isLowStock && (
                  <span className="absolute top-2 right-2 z-10 bg-rose-50 text-rose-800 border border-rose-200 font-mono text-[9px] font-bold px-1.5 py-0.5 rounded">
                    LOW: {product.stockQuantity} LEFT
                  </span>
                )}

                <div className="space-y-2">
                  <div className="h-28 rounded-xl bg-[#F5F2F0] overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-[#8C847C] uppercase font-bold">{product.category}</span>
                    <h4 className="text-xs font-bold text-[#2C2A26] leading-snug line-clamp-2">{product.name}</h4>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#E8E2DD]">
                  <div className="text-sm font-extrabold text-[#4A5D4E]">${product.price.toFixed(2)}</div>
                  <span className="text-[10px] text-[#8C847C] font-mono">Stock: {product.stockQuantity}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Active Cart & Checkout */}
      <div className="w-full lg:w-[380px] bg-[#F5F2F0] border-l border-[#E8E2DD] flex flex-col h-full shadow-sm">
        {/* Cart Header */}
        <div className="p-4 bg-white border-b border-[#E8E2DD] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-[#4A5D4E]" />
            <h3 className="font-bold text-base text-[#2C2A26]">Active Order Cart</h3>
          </div>

          <button
            onClick={clearCart}
            disabled={cart.length === 0}
            className="text-xs text-[#8C847C] hover:text-rose-700 disabled:opacity-30 font-bold transition-colors"
          >
            Clear Cart
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-[#E8E2DD]">
          {cart.length === 0 ? (
            <div className="text-center py-12 space-y-3 text-[#8C847C]">
              <ShoppingCart className="w-12 h-12 mx-auto opacity-30" />
              <p className="text-xs">Cart is empty. Scan barcode or tap items to add.</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={idx} className="pt-3 first:pt-0 flex items-start justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <h5 className="text-xs font-bold text-[#2C2A26] leading-snug">{item.product.name}</h5>
                  <div className="text-[11px] text-[#4A5D4E] font-mono font-bold">${item.product.price.toFixed(2)} each</div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center bg-white rounded-lg border border-[#E8E2DD] p-0.5">
                    <button
                      onClick={() => updateCartQuantity(idx, item.quantity - 1)}
                      className="p-1 text-[#706860] hover:text-[#2C2A26]"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 text-xs font-mono font-bold text-[#2C2A26]">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(idx, item.quantity + 1)}
                      className="p-1 text-[#706860] hover:text-[#2C2A26]"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="text-xs font-bold text-[#2C2A26] w-14 text-right font-mono">
                    ${item.lineTotal.toFixed(2)}
                  </div>

                  <button
                    onClick={() => removeFromCart(idx)}
                    className="text-[#8C847C] hover:text-rose-700 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Totals & Checkout Actions */}
        <div className="p-4 bg-white border-t border-[#E8E2DD] space-y-3">
          <div className="space-y-1.5 text-xs text-[#706860]">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-mono text-[#2C2A26]">${subtotal.toFixed(2)}</span>
            </div>

            {customDiscount > 0 && (
              <div className="flex justify-between text-amber-800 font-bold">
                <span>Discount ({customDiscount}%):</span>
                <span className="font-mono">-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Tax ({taxRate}%):</span>
              <span className="font-mono text-[#2C2A26]">${taxAmount.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-base font-extrabold text-[#2C2A26] pt-2 border-t border-[#E8E2DD]">
              <span>Grand Total:</span>
              <span className="text-[#4A5D4E] font-mono">${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setCustomDiscount(customDiscount === 10 ? 0 : 10)}
              className={`py-2 rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-1 ${
                customDiscount === 10
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : 'bg-[#F5F2F0] text-[#3C3833] border-[#E8E2DD] hover:bg-[#EBE7E4]'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>10% Disc</span>
            </button>

            <button
              onClick={() => setShowPaymentModal(true)}
              disabled={cart.length === 0}
              className="py-2.5 bg-[#4A5D4E] hover:bg-[#3D4E41] disabled:opacity-40 text-[#FDFCFB] font-extrabold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              <CreditCard className="w-4 h-4" />
              <span>Checkout (${grandTotal.toFixed(2)})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Payment Checkout Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2DD] rounded-2xl w-full max-w-md p-6 text-[#3C3833] shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#E8E2DD] pb-3">
              <h3 className="font-bold text-base text-[#2C2A26]">Select Payment Method</h3>
              <button onClick={() => setShowPaymentModal(false)} className="text-[#8C847C] hover:text-[#2C2A26]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                { id: 'cash', label: 'Cash Payment', icon: Banknote },
                { id: 'wallet', label: 'Digital Wallet', icon: Smartphone },
                { id: 'store_credit', label: 'Store Credit', icon: User },
              ].map((m) => {
                const Icon = m.icon;
                const selected = paymentMethod === m.id;

                return (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id as any)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-2.5 text-xs font-bold transition-all ${
                      selected
                        ? 'bg-[#4A5D4E] border-[#3D4E41] text-[#FDFCFB] shadow-sm'
                        : 'bg-[#F5F2F0] border-[#E8E2DD] text-[#706860] hover:bg-[#EBE7E4]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {paymentMethod === 'cash' && (
              <div className="bg-[#F5F2F0] p-4 rounded-xl space-y-3 border border-[#E8E2DD]">
                <label className="block text-xs font-bold text-[#706860]">Amount Tendered ($)</label>
                <input
                  type="number"
                  value={cashTendered}
                  onChange={(e) => setCashTendered(e.target.value)}
                  className="w-full bg-white border border-[#E8E2DD] rounded-lg px-3 py-2 text-lg font-mono text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
                />

                <div className="flex justify-between text-xs font-mono pt-2 border-t border-[#E8E2DD]">
                  <span className="text-[#8C847C]">Change Due:</span>
                  <span className="font-bold text-emerald-700">${cashChange.toFixed(2)}</span>
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-[#E8E2DD] flex items-center justify-between">
              <span className="text-xs text-[#8C847C]">Total: <strong className="text-[#2C2A26]">${grandTotal.toFixed(2)}</strong></span>
              <button
                onClick={handleCompleteSale}
                className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-6 py-2.5 rounded-xl shadow-sm transition-all"
              >
                Complete Sale
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Thermal Receipt Preview Modal */}
      {completedTx && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 border border-slate-300 rounded-2xl w-full max-w-sm p-6 shadow-2xl space-y-4 font-mono text-xs">
            <div className="text-center space-y-1 border-b pb-3 border-dashed border-slate-400">
              <h3 className="font-black text-sm uppercase tracking-wider">{activeEnterprise?.name || 'BIZZY STORE'}</h3>
              <p className="text-[10px] text-slate-600">{activeEnterprise?.storeSettings.receiptHeader}</p>
              <div className="text-[10px] text-slate-500">{completedTx.timestamp}</div>
              <div className="text-[10px] font-bold text-slate-800">RECEIPT #{completedTx.receiptNumber}</div>
            </div>

            <div className="space-y-1.5 divide-y divide-dashed divide-slate-300">
              {completedTx.items.map((item, idx) => (
                <div key={idx} className="pt-1.5 flex justify-between">
                  <div>
                    <div>{item.product.name}</div>
                    <div className="text-[10px] text-slate-500">{item.quantity} x ${item.product.price.toFixed(2)}</div>
                  </div>
                  <div className="font-bold">${item.lineTotal.toFixed(2)}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-slate-400 pt-3 space-y-1">
              <div className="flex justify-between"><span>Subtotal:</span><span>${completedTx.subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Tax:</span><span>${completedTx.taxAmount.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm font-black pt-1 border-t border-slate-900">
                <span>TOTAL:</span>
                <span>${completedTx.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[10px] text-slate-600 pt-1">
                <span>PAID VIA:</span>
                <span className="uppercase">{completedTx.paymentMethod}</span>
              </div>
            </div>

            <div className="text-center text-[10px] text-slate-500 border-t border-dashed border-slate-400 pt-3">
              {activeEnterprise?.storeSettings.receiptFooter}
            </div>

            <div className="pt-2 flex items-center justify-between gap-2">
              <button
                onClick={() => alert('Sent print command to thermal receipt printer!')}
                className="flex-1 bg-slate-900 text-white font-sans text-xs py-2 rounded-xl flex items-center justify-center gap-1.5 font-bold"
              >
                <Printer className="w-4 h-4" />
                Print Thermal
              </button>
              <button
                onClick={() => setCompletedTx(null)}
                className="bg-slate-200 text-slate-800 font-sans text-xs px-4 py-2 rounded-xl font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
