import { useState, useMemo } from 'react';
import { Product, QuoteItem } from '../types';
import { ENTERPRISE_PRODUCTS } from '../data';
import { Search, SlidersHorizontal, Plus, ShoppingCart, Trash2, ShieldCheck, X, Check, Eye } from 'lucide-react';

interface HardwareSectionProps {
  quoteList: QuoteItem[];
  onAddProductToQuoteList: (product: Product) => void;
  onRemoveProductFromQuoteList: (productId: string) => void;
  onUpdateQuoteItemQuantity: (productId: string, quantity: number) => void;
  onClearQuoteList: () => void;
  onProceedToQuoteProposal: () => void;
}

export default function HardwareSection({
  quoteList,
  onAddProductToQuoteList,
  onRemoveProductFromQuoteList,
  onUpdateQuoteItemQuantity,
  onClearQuoteList,
  onProceedToQuoteProposal
}: HardwareSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(8500);
  const [isQuoteDrawerOpen, setIsQuoteDrawerOpen] = useState(false);
  const [selectedDetailProduct, setSelectedDetailProduct] = useState<Product | null>(null);

  // Available Categories
  const categories = ['All', 'Workstations', 'Laptops', 'Networking', 'CCTV & Security', 'Accessories'];

  // Available unique brands
  const brands = useMemo(() => {
    const list = ENTERPRISE_PRODUCTS.map(p => p.brand);
    return Array.from(new Set(list));
  }, []);

  // Filter logic
  const filteredProducts = useMemo(() => {
    return ENTERPRISE_PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      
      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });
  }, [searchTerm, selectedCategory, selectedBrands, maxPrice]);

  const handleBrandToggle = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const totalQuoteListPrice = useMemo(() => {
    return quoteList.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }, [quoteList]);

  const totalQuoteListItems = useMemo(() => {
    return quoteList.reduce((sum, item) => sum + item.quantity, 0);
  }, [quoteList]);

  return (
    <div id="hardware-section" className="pt-24 pb-16 px-4 max-w-7xl mx-auto space-y-8 relative">
      {/* Decorative Blur Background glow */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl -z-10 animate-pulse" />

      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-gray-800 pb-6">
        <div className="space-y-1">
          <span className="font-mono text-xs text-orange-400 tracking-wider">OFFICIAL PROCUREMENT PORTAL</span>
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-white tracking-tight">
            Enterprise Hardware & Solutions
          </h1>
          <p className="text-gray-400 text-sm">
            Configure workstations, high performance switching matrix systems, and multi-lens camera networks.
          </p>
        </div>

        {/* Live Cart indicator */}
        <button
          onClick={() => setIsQuoteDrawerOpen(true)}
          id="cart-trigger-btn"
          className="relative flex items-center gap-2 bg-gray-900 border border-gray-800 hover:border-orange-500/50 text-white px-5 py-2.5 rounded-xl transition duration-300 shadow-xl cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4 text-orange-400" />
          <span className="text-sm font-medium">Active Quotation List</span>
          {totalQuoteListItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-orange-500 text-slate-950 font-mono font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
              {totalQuoteListItems}
            </span>
          )}
        </button>
      </div>

      {/* Main Catalog View Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* SIDEBAR FILTERS (Column 1) */}
        <div className="lg:col-span-1 space-y-6 bg-gray-900/30 border border-gray-800/80 p-5 rounded-2xl h-fit">
          <div className="flex items-center gap-2 text-white font-semibold pb-3 border-b border-gray-800/60">
            <SlidersHorizontal className="w-4 h-4 text-orange-400" />
            <span className="text-sm tracking-wide">CUSTOM FILTERS</span>
          </div>

          {/* Search box */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-gray-400 uppercase">Search Gear</label>
            <div className="relative">
              <Search className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Model, GPU, UniFi..."
                className="w-full bg-gray-950 border border-gray-800 focus:border-orange-500/80 rounded-xl py-2.5 pl-10 pr-4 text-xs font-mono text-white placeholder-gray-600 outline-none transition"
              />
            </div>
          </div>

          {/* Maximum Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-gray-400">
              <span className="uppercase">Max Price Limit</span>
              <span className="text-orange-400 font-bold">${maxPrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="300"
              max="8500"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-orange-500 h-1 bg-gray-950 rounded cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-gray-600">
              <span>$300</span>
              <span>$5,000</span>
              <span>$8,500</span>
            </div>
          </div>

          {/* Brands Checklist */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400 uppercase">Manufacturer Brand</label>
            <div className="space-y-2 pt-1">
              {brands.map(brand => (
                <label key={brand} className="flex items-center gap-2.5 text-xs text-gray-300 hover:text-white cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandToggle(brand)}
                    className="rounded border-gray-800 bg-gray-950 text-orange-500 focus:ring-orange-500 accent-orange-500"
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Reset Filters button */}
          {(searchTerm !== '' || selectedCategory !== 'All' || selectedBrands.length > 0 || maxPrice < 8500) && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedBrands([]);
                setMaxPrice(8500);
              }}
              className="w-full text-center font-mono text-[11px] text-red-400 hover:text-red-300 pt-2 border-t border-gray-800/40 select-none cursor-pointer"
            >
              Clear All Filters
            </button>
          )}
        </div>

        {/* PRODUCTS DIRECTORY GRID (Column 2-4) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Categories Tab selectors */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono rounded-xl tracking-wider border whitespace-nowrap transition duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-orange-950 border-orange-500 text-orange-400 font-semibold'
                    : 'bg-gray-900/40 border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Total Matches indicator */}
          <div className="flex justify-between items-center text-xs text-gray-500 font-mono">
            <span>Query returned {filteredProducts.length} certified products</span>
            <span>CDP Verified Stock Units</span>
          </div>

          {/* Catalog Item Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  className="bg-gray-900/25 border border-gray-800 hover:border-orange-500/30 rounded-2xl overflow-hidden shadow-md hover:shadow-orange-950/20 flex flex-col justify-between transition-all duration-300 group"
                >
                  {/* Thumbnail */}
                  <div className="relative h-44 overflow-hidden bg-gray-950">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    />
                    <span className="absolute top-3 left-3 bg-orange-950/95 border border-orange-800/50 px-2.5 py-1 rounded text-[10px] font-mono text-orange-400 font-semibold tracking-wider uppercase">
                      {product.brand}
                    </span>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[10px] text-orange-450 tracking-wider uppercase">
                        {product.category}
                      </span>
                      <h3 className="text-sm font-semibold text-white mt-1 group-hover:text-orange-400 transition-colors duration-200">
                        {product.name}
                      </h3>
                      <p className="text-gray-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-800/80 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-base font-bold text-white">
                          ${product.price.toLocaleString()}
                        </span>
                        <span className="font-mono text-[11px] text-emerald-400 flex items-center gap-1">
                          <Check className="w-3 h-3" /> Certified Stock
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedDetailProduct(product)}
                          className="flex-1 bg-gray-950 border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white px-2 py-2 rounded-xl text-xs font-mono flex items-center justify-center gap-1 cursor-pointer transition"
                          title="View Specs"
                        >
                          <Eye className="w-3.5 h-3.5" /> Details
                        </button>
                        <button
                          onClick={() => onAddProductToQuoteList(product)}
                          className="flex-[2] bg-orange-950/60 hover:bg-orange-500 hover:text-slate-950 text-orange-400 text-xs font-mono font-medium py-2 rounded-xl border border-orange-850/50 flex items-center justify-center gap-1 cursor-pointer transition"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add to Quote
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-gray-900/20 border border-gray-800 rounded-3xl p-12 text-center space-y-4 max-w-lg mx-auto">
              <div className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center mx-auto text-gray-500">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="font-display text-white text-lg font-medium">No Products Found</h3>
              <p className="text-gray-400 text-xs">
                We couldn't find matches matching your active filters. Try adjusting your brand checkboxes or search text.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedBrands([]);
                  setSearchTerm('');
                  setMaxPrice(8500);
                }}
                className="bg-gray-900 hover:bg-gray-800 text-xs text-gray-300 font-mono px-4 py-2 border border-gray-800 rounded-xl transition cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>
      </div>

      {/* DRAWER COMPONENT: SLIDING QUOTE BUILDER (CART) */}
      {isQuoteDrawerOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-md bg-gray-950 border-l border-gray-800 h-full p-6 flex flex-col justify-between shadow-2xl relative">
            
            {/* Header */}
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-800">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4 text-orange-400" />
                  <span className="font-display font-medium text-lg text-white">Quotation Cart Estimate</span>
                </div>
                <button
                  onClick={() => setIsQuoteDrawerOpen(false)}
                  className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-900 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="mt-6 space-y-4 overflow-y-auto max-h-[60vh] pr-1">
                {quoteList.length > 0 ? (
                  quoteList.map(item => (
                    <div key={item.product.id} className="flex gap-4 p-3 bg-gray-900/35 border border-gray-800/60 rounded-xl relative">
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-950 flex-none">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 space-y-1">
                        <span className="font-mono text-[9px] text-orange-400 uppercase tracking-widest">{item.product.brand}</span>
                        <h4 className="text-xs font-semibold text-white truncate max-w-[200px]">{item.product.name}</h4>
                        <div className="flex justify-between items-center mt-1">
                          <span className="font-mono text-xs font-bold text-gray-300">
                            ${item.product.price.toLocaleString()}
                          </span>
                          
                          {/* Sizing quantity controls */}
                          <div className="flex items-center bg-gray-950 border border-gray-800 rounded-lg px-2 py-0.5">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  onUpdateQuoteItemQuantity(item.product.id, item.quantity - 1);
                                } else {
                                  onRemoveProductFromQuoteList(item.product.id);
                                }
                              }}
                              className="text-gray-400 hover:text-red-400 font-bold px-1"
                            >
                              -
                            </button>
                            <span className="font-mono text-xs text-white px-2.5 font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuoteItemQuantity(item.product.id, item.quantity + 1)}
                              className="text-gray-400 hover:text-orange-400 font-bold px-1"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveProductFromQuoteList(item.product.id)}
                        className="text-gray-500 hover:text-red-400 absolute top-2 right-2 transition"
                        title="Remove product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 space-y-3">
                    <div className="w-10 h-10 border border-dashed border-gray-700/60 rounded-full flex items-center justify-center mx-auto text-gray-600">
                      <ShoppingCart className="w-4 h-4" />
                    </div>
                    <p className="text-gray-400 text-xs">Your quotation draft is empty.</p>
                    <p className="text-gray-500 text-[11px]">Add equipment from the shopping menu catalogs to compile costs.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions and pricing calculations */}
            <div className="pt-4 border-t border-gray-800 space-y-4">
              <div className="space-y-1.5 font-mono text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Hardware Subtotal:</span>
                  <span>${totalQuoteListPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>SLA Network Planning (10%):</span>
                  <span>${Math.round(totalQuoteListPrice * 0.1).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-sm pt-2 border-t border-gray-800/40">
                  <span>Estimated Total Quote:</span>
                  <span className="text-orange-450">${Math.round(totalQuoteListPrice * 1.1).toLocaleString()}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={onClearQuoteList}
                  disabled={quoteList.length === 0}
                  className="bg-gray-950 border border-gray-800 hover:border-red-900 hover:text-red-300 text-gray-400 text-xs font-mono py-2.5 rounded-xl transition cursor-pointer disabled:opacity-50"
                >
                  Reset Draft
                </button>
                <button
                  onClick={() => {
                    setIsQuoteDrawerOpen(false);
                    onProceedToQuoteProposal();
                  }}
                  disabled={quoteList.length === 0}
                  className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-450 hover:to-amber-550 text-slate-950 font-mono text-xs font-bold py-2.5 rounded-xl transition shadow-lg cursor-pointer disabled:opacity-50"
                >
                  Apply to Quote Form
                </button>
              </div>

              <div className="flex items-center gap-2 justify-center text-[10px] text-gray-500 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-550" />
                <span>CDP Secure Technical Pricing</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* DETAIL MODAL OVERLAY: FULL HARDWARE SPECS SHEET */}
      {selectedDetailProduct && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-gray-950 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col justify-between">
            
            {/* Modal Body */}
            <div className="overflow-y-auto">
              <div className="relative h-64 bg-gray-950">
                <img
                  src={selectedDetailProduct.image}
                  alt={selectedDetailProduct.name}
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent" />
                
                <button
                  onClick={() => setSelectedDetailProduct(null)}
                  className="absolute top-4 right-4 bg-gray-950/80 hover:bg-gray-900 text-gray-400 hover:text-white p-1.5 rounded-full border border-gray-850"
                >
                  <X className="w-5 h-5" />
                </button>

                 <div className="absolute bottom-4 left-6 right-6">
                  <span className="font-mono text-xs text-orange-400 font-bold uppercase tracking-wider">
                    {selectedDetailProduct.brand} // {selectedDetailProduct.category}
                  </span>
                  <h2 className="font-display font-medium text-2xl sm:text-3xl text-white mt-1 leading-tight">
                    {selectedDetailProduct.name}
                  </h2>
                </div>
              </div>

              {/* Text Description and Specs */}
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-wider">Corporate Description</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {selectedDetailProduct.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-wider">Verified Engineering Specifications</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedDetailProduct.specifications.map((spec, i) => (
                       <div key={i} className="bg-gray-900/40 border border-gray-850 p-3 rounded-xl flex gap-2.5 items-start">
                        <span className="text-orange-500 font-bold font-mono text-sm">▪</span>
                        <span className="font-mono text-xs text-gray-300 leading-normal">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-900/60 border-t border-gray-800/80 px-6 py-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              <div>
                <span className="font-mono text-xs text-gray-500 uppercase block">Certified Pricing Rate</span>
                <span className="font-mono text-xl font-extrabold text-white">
                  ${selectedDetailProduct.price.toLocaleString()}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedDetailProduct(null)}
                  className="bg-gray-950 border border-gray-800 hover:border-gray-700 text-xs font-mono text-gray-400 px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Close Window
                </button>
                <button
                  onClick={() => {
                    onAddProductToQuoteList(selectedDetailProduct);
                    setSelectedDetailProduct(null);
                  }}
                  className="bg-orange-950 hover:bg-orange-500 hover:text-slate-950 text-orange-400 text-xs font-mono font-medium px-5 py-2.5 rounded-xl border border-orange-800/40 cursor-pointer transition"
                >
                  Add This Unit to Quote Cart
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
