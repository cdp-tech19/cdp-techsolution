import { useState, useEffect } from 'react';
import { ActiveTab, Product, QuoteItem } from './types';
import HomeSection from './components/HomeSection';
import HardwareSection from './components/HardwareSection';
import RepairSection from './components/RepairSection';
import HotelITSection from './components/HotelITSection';
import ContactSection from './components/ContactSection';
import Logo from './components/Logo';
import { Server, Wrench, Shield, Laptop, Network, MessageSquare, PhoneCall, ListFilter, Menu, X, ShoppingCart, HelpCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [quoteList, setQuoteList] = useState<QuoteItem[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Read quote list from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('cdp_quote_list');
    if (saved) {
      try {
        setQuoteList(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading quote storage item', e);
      }
    }
  }, []);

  // Save changes to local storage
  const saveQuoteListToStorage = (list: QuoteItem[]) => {
    setQuoteList(list);
    localStorage.setItem('cdp_quote_list', JSON.stringify(list));
  };

  // Add Item to Quotation List
  const handleAddProductToQuoteList = (product: Product) => {
    const existingIndex = quoteList.findIndex(item => item.product.id === product.id);
    if (existingIndex > -1) {
      const updated = [...quoteList];
      updated[existingIndex].quantity += 1;
      saveQuoteListToStorage(updated);
    } else {
      const updated = [...quoteList, { product, quantity: 1 }];
      saveQuoteListToStorage(updated);
    }
  };

  // Remove Item
  const handleRemoveProductFromQuoteList = (productId: string) => {
    const updated = quoteList.filter(item => item.product.id !== productId);
    saveQuoteListToStorage(updated);
  };

  // Update quantity count
  const handleUpdateQuoteItemQuantity = (productId: string, quantity: number) => {
    const updated = quoteList.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    saveQuoteListToStorage(updated);
  };

  // Reset/Clear Quote Cart list
  const handleClearQuoteList = () => {
    saveQuoteListToStorage([]);
  };

  const currentCartCount = quoteList.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-gray-200 flex flex-col justify-between">
      
      {/* GLOBAL ENTERPRISE TOP NAVIGATION HUB */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-slate-950/80 backdrop-blur-md border-b border-gray-900 z-40">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          
          {/* Logo Frame matching image titles */}
          <div 
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} 
            className="cursor-pointer select-none group"
          >
            <Logo size="md" variant="hybrid" />
          </div>

          {/* Desktop Navigation Link buttons */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: 'home', label: 'Home Page' },
              { id: 'hardware', label: 'Hardware Catalog' },
              { id: 'repairs', label: 'Repair Services' },
              { id: 'hotel-it', label: 'Hotel IT Ecosystem' },
              { id: 'contact', label: 'Instant Quotation' }
            ].map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium tracking-wider select-none transition cursor-pointer ${
                    isActive 
                      ? 'bg-gradient-to-r from-sky-955/40 to-orange-950/40 text-orange-400 border border-orange-500/30 shadow-sm shadow-orange-500/10' 
                      : 'text-gray-400 hover:text-white border border-transparent'
                  }`}
                >
                  {tab.label.toUpperCase()}
                </button>
              );
            })}
          </nav>

          {/* Right Action buttons Block */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Direct hotline links */}
            <div className="text-right">
              <p className="font-mono text-[9px] text-gray-500 font-bold leading-tight uppercase">SLA DIRECT HOTLINE</p>
              <p className="font-mono text-xs font-bold text-orange-500">1800-456-999</p>
            </div>

            {/* Quick Quotation link bar count */}
            <button
              onClick={() => {
                if (activeTab !== 'hardware') {
                  setActiveTab('hardware');
                } else {
                  // If already in hardware section, trigger the quote cart trigger DOM element directly or state representation
                  const trigger = document.getElementById('cart-trigger-btn');
                  if (trigger) trigger.click();
                }
              }}
              className="bg-orange-950/60 border border-orange-500/30 hover:bg-orange-500 hover:text-slate-950 text-orange-400 px-3.5 py-2 rounded-xl flex items-center gap-2 text-xs font-mono font-medium cursor-pointer transition shadow-lg shadow-orange-500/5 hover:shadow-orange-500/20"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>QUOTE DRAFT ({currentCartCount})</span>
            </button>
          </div>

          {/* Mobile responsive drawer toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-gray-400 hover:text-white hover:bg-gray-900 border border-gray-800 rounded-lg transition"
            title="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </header>

      {/* MOBILE HEADER ACCORDION MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 bg-slate-950/95 backdrop-blur-lg border-b border-gray-900 z-30 lg:hidden py-4 px-4 space-y-3">
          {[
            { id: 'home', label: 'Home Page' },
            { id: 'hardware', label: 'Hardware Catalog' },
            { id: 'repairs', label: 'Repair Services' },
            { id: 'hotel-it', label: 'Hotel IT Ecosystem' },
            { id: 'contact', label: 'Instant Quotation' }
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left py-2 px-4 rounded-xl text-xs font-mono font-medium tracking-larger border transition ${
                  isActive
                    ? 'bg-orange-950/40 border-orange-500/50 text-orange-400'
                    : 'bg-transparent border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {tab.label.toUpperCase()}
              </button>
            );
          })}
          
          <div className="pt-4 border-t border-gray-900 flex justify-between items-center text-xs font-mono">
            <div>
              <p className="text-[10px] text-gray-500 font-bold uppercase leading-tight">TELEPHONE SUPPORT</p>
              <p className="text-orange-500 font-bold">1800-456-999</p>
            </div>

            <button
              onClick={() => {
                setActiveTab('hardware');
                setMobileMenuOpen(false);
              }}
              className="bg-orange-950 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-xl text-xs font-mono font-medium flex items-center gap-2"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>DRAFT QTY ({currentCartCount})</span>
            </button>
          </div>
        </div>
      )}

      {/* RENDER THE ACTIVE MODULE SECTION DYNAMICALLY */}
      <main className="flex-1 w-full relative">
        {activeTab === 'home' && (
          <HomeSection 
            setActiveTab={setActiveTab} 
            onAddProductToQuoteList={handleAddProductToQuoteList}
          />
        )}
        
        {activeTab === 'hardware' && (
          <HardwareSection
            quoteList={quoteList}
            onAddProductToQuoteList={handleAddProductToQuoteList}
            onRemoveProductFromQuoteList={handleRemoveProductFromQuoteList}
            onUpdateQuoteItemQuantity={handleUpdateQuoteItemQuantity}
            onClearQuoteList={handleClearQuoteList}
            onProceedToQuoteProposal={() => setActiveTab('contact')}
          />
        )}

        {activeTab === 'repairs' && (
          <RepairSection />
        )}

        {activeTab === 'hotel-it' && (
          <HotelITSection />
        )}

        {activeTab === 'contact' && (
          <ContactSection 
            quoteList={quoteList} 
            onClearQuoteList={handleClearQuoteList}
          />
        )}
      </main>

      {/* FLOATING DIRECT TECHNICAL WIDGET HELPER */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col items-end gap-2.5">
        <button
          onClick={() => setActiveTab('contact')}
          className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-slate-950 hover:text-slate-950 font-semibold text-xs py-3 px-4 rounded-full shadow-lg shadow-orange-500/20 group select-none cursor-pointer border border-orange-400/20"
        >
          <MessageSquare className="w-4.5 h-4.5 text-slate-950 flex-none" />
          <span className="font-mono text-[10px] tracking-wider text-slate-950 uppercase font-bold">
            Live Quote Draft Estimate ({currentCartCount})
          </span>
        </button>
      </div>

      {/* CORPORATE FOOTER SECTION */}
      <footer className="bg-slate-950 border-t border-gray-900 py-10 px-4 mt-16 text-center text-xs space-y-4 font-mono select-none">
        
        <div className="flex flex-col items-center gap-2">
          <div 
            onClick={() => setActiveTab('home')} 
            className="cursor-pointer select-none group inline-block"
          >
            <Logo size="md" variant="hybrid" className="mb-1" />
          </div>
          <p className="text-gray-500 text-[10px] sm:text-xs">
            Architecting Robust Networks // Laying Secure Foundational Systems since 2014.
          </p>
        </div>

        {/* Link navigation */}
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-[10px] text-gray-500 max-w-xl mx-auto pt-2">
          <button onClick={() => setActiveTab('home')} className="hover:text-orange-400 cursor-pointer">HOME</button>
          <span>•</span>
          <button onClick={() => setActiveTab('hardware')} className="hover:text-orange-400 cursor-pointer">HARDWARE CATALOG</button>
          <span>•</span>
          <button onClick={() => setActiveTab('repairs')} className="hover:text-orange-400 cursor-pointer">REPAIRS</button>
          <span>•</span>
          <button onClick={() => setActiveTab('hotel-it')} className="hover:text-orange-400 cursor-pointer">HOTEL IT BLUEPRINT</button>
          <span>•</span>
          <button onClick={() => setActiveTab('contact')} className="hover:text-orange-400 cursor-pointer">REQUEST QUOTE</button>
        </div>

        {/* Copyright notice and metadata flags */}
        <div className="pt-4 border-t border-gray-900/40 text-[9px] text-gray-600 flex flex-col sm:flex-row justify-between items-center gap-2 max-w-7xl mx-auto">
          <span>© 2026 CDP TechSolution Co. Ltd. All rights reserved. ISO-9001 and Fluke Certified.</span>
          <span className="text-gray-700 font-bold uppercase tracking-widest bg-orange-950/20 px-2 py-0.5 rounded border border-orange-900/40">
            SYSTEM STATUS: SECURE STABLE ACTIVE // <span className="text-orange-500">PORT 3000</span>
          </span>
        </div>

      </footer>

    </div>
  );
}
