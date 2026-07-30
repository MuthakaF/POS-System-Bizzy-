import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { Product } from '../types/bcos';
import { getRolePermissions } from '../utils/permissions';
import {
  Package,
  Plus,
  Search,
  AlertTriangle,
  QrCode,
  Edit3,
  CheckCircle2,
  X,
  Layers,
  Printer,
  ShieldAlert,
} from 'lucide-react';

export const InventoryManager: React.FC = () => {
  const { products, addProduct, updateProductStock, activeEnterprise, currentUser } = useBCOS();
  const permissions = getRolePermissions(currentUser.role);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [stockAdjModalProduct, setStockAdjModalProduct] = useState<Product | null>(null);
  const [adjStockValue, setAdjStockValue] = useState<number>(0);
  const [showBarcodeLabelModal, setShowBarcodeLabelModal] = useState<Product | null>(null);

  // New Product Form state
  const [newProdName, setNewProdName] = useState('');
  const [newProdSku, setNewProdSku] = useState('');
  const [newProdBarcode, setNewProdBarcode] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Accessories');
  const [newProdPrice, setNewProdPrice] = useState(29.99);
  const [newProdCostPrice, setNewProdCostPrice] = useState(10.0);
  const [newProdStock, setNewProdStock] = useState(25);
  const [newProdReorder, setNewProdReorder] = useState(10);

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery);
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdSku || !newProdBarcode) return;

    addProduct({
      name: newProdName,
      sku: newProdSku,
      barcode: newProdBarcode,
      category: newProdCategory,
      price: newProdPrice,
      costPrice: newProdCostPrice,
      stockQuantity: newProdStock,
      reorderPoint: newProdReorder,
      supplierId: 'sup-apple-01',
      image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=300&q=80',
      unit: 'pcs',
    });

    setShowAddModal(false);
    // Reset form
    setNewProdName('');
    setNewProdSku('');
    setNewProdBarcode('');
  };

  const handleStockAdjust = () => {
    if (stockAdjModalProduct) {
      updateProductStock(stockAdjModalProduct.id, adjStockValue);
      setStockAdjModalProduct(null);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 text-[#3C3833]">
      {/* Header & Quick Action */}
      <div className="bg-white border border-[#E8E2DD] p-5 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Inventory Catalog</h2>
            <p className="text-xs text-[#8C847C]">
              Stock levels, barcodes & catalog management
            </p>
          </div>
        </div>

        {permissions.canCreateProducts ? (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        ) : currentUser.role === 'enterprise_supply_manager' ? (
          <button
            onClick={() => alert('Catalog product addition request submitted to Enterprise Admin for approval.')}
            className="bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Request Catalog Product</span>
          </button>
        ) : null}
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-[#E8E2DD] p-3.5 rounded-2xl">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-[#8C847C]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search catalog by name, SKU, barcode..."
            className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-10 pr-4 py-2 text-xs text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#4A5D4E] text-[#FDFCFB] shadow-sm'
                  : 'bg-[#F5F2F0] text-[#706860] border border-[#E8E2DD] hover:bg-[#EBE7E4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white border border-[#E8E2DD] rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F2F0] text-[#706860] uppercase font-mono text-[10px] border-b border-[#E8E2DD]">
              <tr>
                <th className="p-4">Product Details</th>
                <th className="p-4">SKU & Barcode</th>
                <th className="p-4">Category</th>
                <th className="p-4">{permissions.canViewBuyingCosts ? 'Price / Cost / Margin' : 'Selling Price'}</th>
                <th className="p-4">Stock Level</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E2DD]">
              {filteredProducts.map((prod) => {
                const isLow = prod.stockQuantity <= prod.reorderPoint;
                const margin = ((prod.price - prod.costPrice) / prod.price) * 100;

                return (
                  <tr key={prod.id} className="hover:bg-[#F5F2F0]/50 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img src={prod.image} alt={prod.name} className="w-10 h-10 rounded-xl object-cover bg-[#F5F2F0]" />
                      <div>
                        <div className="font-bold text-[#2C2A26] text-xs">{prod.name}</div>
                        <div className="text-[10px] text-[#8C847C] font-mono">ID: {prod.id}</div>
                      </div>
                    </td>

                    <td className="p-4 font-mono">
                      <div className="text-[#4A5D4E] font-bold">{prod.sku}</div>
                      <div className="text-[#8C847C] text-[10px]">{prod.barcode}</div>
                    </td>

                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded bg-[#F5F2F0] text-[#3C3833] text-[11px] font-bold border border-[#E8E2DD]">
                        {prod.category}
                      </span>
                    </td>

                    <td className="p-4 font-mono">
                      <div className="font-bold text-[#2C2A26]">${prod.price.toFixed(2)}</div>
                      {permissions.canViewBuyingCosts ? (
                        <div className="text-[10px] text-emerald-800 font-bold">
                          {margin.toFixed(0)}% Margin (Cost: ${prod.costPrice.toFixed(2)})
                        </div>
                      ) : (
                        <div className="text-[10px] text-[#8C847C] font-medium">Retail Price</div>
                      )}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-mono font-black text-sm ${isLow ? 'text-rose-700' : 'text-emerald-800'}`}>
                          {prod.stockQuantity} {prod.unit}
                        </span>
                        {isLow && (
                          <span className="flex items-center gap-1 text-[10px] bg-rose-50 text-rose-800 px-1.5 py-0.5 rounded font-mono border border-rose-200 font-bold">
                            <AlertTriangle className="w-3 h-3 text-rose-700" /> REORDER
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => {
                          setStockAdjModalProduct(prod);
                          setAdjStockValue(prod.stockQuantity);
                        }}
                        className="p-1.5 bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#3C3833] rounded-lg text-xs font-semibold border border-[#E8E2DD]"
                        title="Adjust Stock Quantity"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setShowBarcodeLabelModal(prod)}
                        className="p-1.5 bg-[#F5F2F0] hover:bg-[#EBE7E4] text-[#4A5D4E] border border-[#E8E2DD] rounded-lg text-xs font-semibold"
                        title="Print Barcode Label"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateProduct}
            className="bg-white border border-[#E8E2DD] rounded-2xl w-full max-w-md p-6 text-[#3C3833] shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E8E2DD] pb-3">
              <h3 className="font-bold text-base text-[#2C2A26]">Add New Catalog Product</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-[#8C847C] hover:text-[#2C2A26]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#706860] font-bold mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="e.g. Wireless Noise-Canceling Headphones"
                  className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 text-[#2C2A26]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#706860] font-bold mb-1">SKU Code</label>
                  <input
                    type="text"
                    required
                    value={newProdSku}
                    onChange={(e) => setNewProdSku(e.target.value)}
                    placeholder="SKU-8800"
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#2C2A26]"
                  />
                </div>
                <div>
                  <label className="block text-[#706860] font-bold mb-1">Barcode Number</label>
                  <input
                    type="text"
                    required
                    value={newProdBarcode}
                    onChange={(e) => setNewProdBarcode(e.target.value)}
                    placeholder="885909123456"
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#2C2A26]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#706860] font-bold mb-1">Retail Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(parseFloat(e.target.value))}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#2C2A26]"
                  />
                </div>
                <div>
                  <label className="block text-[#706860] font-bold mb-1">Cost Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newProdCostPrice}
                    onChange={(e) => setNewProdCostPrice(parseFloat(e.target.value))}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#2C2A26]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#706860] font-bold mb-1">Initial Stock</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(parseInt(e.target.value))}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#2C2A26]"
                  />
                </div>
                <div>
                  <label className="block text-[#706860] font-bold mb-1">Reorder Point</label>
                  <input
                    type="number"
                    value={newProdReorder}
                    onChange={(e) => setNewProdReorder(parseInt(e.target.value))}
                    className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 font-mono text-[#2C2A26]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8E2DD] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-xs text-[#8C847C] hover:text-[#2C2A26] font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs rounded-xl shadow-sm"
              >
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stock Adjustment Modal */}
      {stockAdjModalProduct && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E2DD] rounded-2xl w-full max-w-sm p-6 text-[#3C3833] shadow-xl space-y-4">
            <h3 className="font-bold text-base text-[#2C2A26]">Adjust Stock for {stockAdjModalProduct.name}</h3>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#706860]">New Physical Stock Quantity</label>
              <input
                type="number"
                value={adjStockValue}
                onChange={(e) => setAdjStockValue(parseInt(e.target.value) || 0)}
                className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-lg px-3 py-2 text-lg font-mono text-[#2C2A26]"
              />
            </div>

            <div className="pt-3 border-t border-[#E8E2DD] flex justify-end gap-2">
              <button onClick={() => setStockAdjModalProduct(null)} className="px-3 py-1.5 text-xs text-[#8C847C] font-bold">
                Cancel
              </button>
              <button
                onClick={handleStockAdjust}
                className="px-4 py-1.5 bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold text-xs rounded-xl shadow-sm"
              >
                Confirm Stock Adjustment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Barcode Label Print Generator Preview */}
      {showBarcodeLabelModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 border border-slate-300 rounded-2xl w-full max-w-xs p-6 shadow-2xl space-y-4 text-center font-mono">
            <div className="text-xs font-black uppercase tracking-wider">{activeEnterprise?.name}</div>
            <div className="text-sm font-bold">{showBarcodeLabelModal.name}</div>

            {/* Simulated Barcode Stripes */}
            <div className="bg-slate-100 p-4 rounded-xl border border-slate-300 flex flex-col items-center justify-center space-y-1">
              <div className="h-12 w-full bg-[repeating-linear-gradient(90deg,#000,#000_2px,#fff_2px,#fff_5px)]" />
              <div className="text-xs font-bold font-mono tracking-widest">{showBarcodeLabelModal.barcode}</div>
            </div>

            <div className="text-lg font-black text-[#4A5D4E]">${showBarcodeLabelModal.price.toFixed(2)}</div>

            <button
              onClick={() => {
                alert('Sent barcode label to Zebra Printer!');
                setShowBarcodeLabelModal(null);
              }}
              className="w-full bg-[#3C3833] text-[#FDFCFB] font-sans text-xs py-2 rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Print Label (2x1")
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
