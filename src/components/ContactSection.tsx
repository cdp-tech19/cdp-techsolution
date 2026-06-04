import React, { useState, useMemo, useEffect } from 'react';
import { QuoteItem } from '../types';
import { MapPin, Phone, Mail, Clock, ShieldCheck, CheckCircle, RefreshCw, Printer, FileText, Globe } from 'lucide-react';
import { PARTNERS } from '../data';
import Logo from './Logo';

interface ContactSectionProps {
  quoteList: QuoteItem[];
  onClearQuoteList: () => void;
}

export default function ContactSection({ quoteList, onClearQuoteList }: ContactSectionProps) {
  // Preselected parameters from Shop Cart
  const initialHardwareSubtotal = useMemo(() => {
    return quoteList.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }, [quoteList]);

  // Form states
  const [personName, setPersonName] = useState('');
  const [corpEmail, setCorpEmail] = useState('');
  const [corpName, setCorpName] = useState('');
  const [proposalSubmitted, setProposalSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // SLA Calculator states
  const [workstationCount, setWorkstationCount] = useState<number>(5);
  const [cctvCount, setCctvCount] = useState<number>(8);
  const [wifiCount, setWifiCount] = useState<number>(4);
  const [serverCount, setServerCount] = useState<number>(1);
  const [slaTier, setSlaTier] = useState<'standard' | 'premium' | 'mission-critical'>('premium');

  // Interactive Calculations
  const calculatedTotals = useMemo(() => {
    const wsCost = workstationCount * 1500;
    const cctvCost = cctvCount * 450;
    const wifiCost = wifiCount * 750;
    const srvCost = serverCount * 4000;
    
    // Subtotal hardware configured from slider parameters
    const customConfigSubtotal = wsCost + cctvCost + wifiCost + srvCost;
    
    // Combine with cart hardware subtotal if any
    const hardwareTotal = customConfigSubtotal + initialHardwareSubtotal;

    // SLA monthly care costs
    const monthlySlaRates = {
      standard: 250,
      premium: 750,
      'mission-critical': 1500
    };

    const monthlyCost = monthlySlaRates[slaTier];
    const deploymentFee = Math.round(hardwareTotal * 0.12); // Configuration and physical deployment splice
    const totalSetupFee = hardwareTotal + deploymentFee;

    return {
      hardwareTotal,
      deploymentFee,
      totalSetupFee,
      monthlyCost
    };
  }, [workstationCount, cctvCount, wifiCount, serverCount, slaTier, initialHardwareSubtotal]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personName || !corpEmail || !corpName) {
      alert('Please fill in required fields: Name, Company, and Email.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setProposalSubmitted(true);
      setIsSubmitting(false);
    }, 1000);
  };

  const handleResetForm = () => {
    setPersonName('');
    setCorpEmail('');
    setCorpName('');
    setProposalSubmitted(false);
    onClearQuoteList();
  };

  return (
    <div id="contact-section" className="pt-24 pb-16 px-4 max-w-7xl mx-auto space-y-16 relative">
      {/* Decorative background aura */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-3xl -z-10" />

      {/* Title head */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="font-mono text-xs text-orange-400 tracking-wider block uppercase font-bold">CDP SERVICE PORTAL</span>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-white tracking-tight leading-tight">
          Connect with our Technical Experts
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm">
          Submit customized requests to our network architects and secure diagnostic quotes in real time.
        </p>
      </div>

      {/* CORE CONTACT DETAILS & INSTANT QUOTE GENERATOR SPLIT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* INTERACTIVE SOLUTONS ESTIMATOR CALCULATOR (Column 1-7) */}
        <div className="lg:col-span-7 bg-gray-900/20 border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-8">
          <div className="border-b border-gray-800/80 pb-4">
            <h2 className="font-display text-white font-medium text-lg">Solution Configuration & Quotation Engine</h2>
            <p className="text-gray-400 text-xs">
              Interact with parameters sliders. Subtotals will instantly adjust combined with any active shop selections.
            </p>
          </div>

          <div className="space-y-6">
            
            {/* Workstations slide control */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-xs text-gray-400">
                <span>GPU Active Workstations ($1,500 /ea)</span>
                <span className="text-orange-400 font-bold">{workstationCount} Units</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                value={workstationCount}
                onChange={(e) => setWorkstationCount(Number(e.target.value))}
                className="w-full accent-orange-500 h-1.5 bg-gray-950 rounded cursor-pointer"
              />
            </div>

            {/* Cameras slide control */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-xs text-gray-400">
                <span>CCTV 4K Infrared Security Cameras ($450 /ea with cabling)</span>
                <span className="text-orange-400 font-bold">{cctvCount} Units</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="2"
                value={cctvCount}
                onChange={(e) => setCctvCount(Number(e.target.value))}
                className="w-full accent-orange-500 h-1.5 bg-gray-950 rounded cursor-pointer"
              />
            </div>

            {/* Access points slide control */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-xs text-gray-400">
                <span>Wi-Fi 6E Outdoor/Indoor Access Points ($750 /ea managed)</span>
                <span className="text-orange-400 font-bold">{wifiCount} Units</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                step="1"
                value={wifiCount}
                onChange={(e) => setWifiCount(Number(e.target.value))}
                className="w-full accent-orange-500 h-1.5 bg-gray-950 rounded cursor-pointer"
              />
            </div>

            {/* Servers slide control */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-xs text-gray-400">
                <span>Dell PowerVault Matrix Servers & SAN pools ($4,000 /ea)</span>
                <span className="text-orange-400 font-bold">{serverCount} Rack Units</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="1"
                value={serverCount}
                onChange={(e) => setServerCount(Number(e.target.value))}
                className="w-full accent-orange-500 h-1.5 bg-gray-950 rounded cursor-pointer"
              />
            </div>

            {/* SLA support selection */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-mono text-gray-400 uppercase">SUPPORT Tier SLA (Monthly recurring)</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setSlaTier('standard')}
                  className={`p-3 text-left border rounded-xl tracking-wide transition font-sans cursor-pointer ${
                    slaTier === 'standard'
                      ? 'bg-orange-950/40 border-orange-500 text-orange-400'
                      : 'bg-gray-950 border-gray-850 hover:border-gray-800 text-gray-300'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider">STANDARD SLA</p>
                  <p className="text-[10px] text-gray-500 mt-1">9x5 Technical Remote, 4hr respond limit.</p>
                  <p className="font-mono text-xs font-semibold mt-2 text-white">$250/mo</p>
                </button>

                <button
                  type="button"
                  onClick={() => setSlaTier('premium')}
                  className={`p-3 text-left border rounded-xl tracking-wide transition font-sans cursor-pointer ${
                    slaTier === 'premium'
                      ? 'bg-orange-950/40 border-orange-500 text-orange-400'
                      : 'bg-gray-950 border-gray-850 hover:border-gray-800 text-gray-300'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider">PREMIUM CARE</p>
                  <p className="text-[10px] text-gray-500 mt-1">24x7 SLA support, under 2 hour callback.</p>
                  <p className="font-mono text-xs font-semibold mt-2 text-white">$750/mo</p>
                </button>

                <button
                  type="button"
                  onClick={() => setSlaTier('mission-critical')}
                  className={`p-3 text-left border rounded-xl tracking-wide transition font-sans cursor-pointer ${
                    slaTier === 'mission-critical'
                      ? 'bg-orange-950/40 border-orange-500 text-orange-400'
                      : 'bg-gray-950 border-gray-850 hover:border-gray-800 text-gray-300'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider">CRITICAL SLA</p>
                  <p className="text-[10px] text-gray-500 mt-1">Dedicated engineer, guaranteed 1hr on-site.</p>
                  <p className="font-mono text-xs font-semibold mt-2 text-white">$1,500/mo</p>
                </button>
              </div>
            </div>

            {/* Cart sync notification */}
            {initialHardwareSubtotal > 0 && (
              <div className="bg-gray-950/90 border border-orange-500/20 rounded-xl p-3 flex justify-between items-center text-xs text-gray-300 pr-5">
                <span className="font-mono text-orange-400">⚡ Shopping Cart Sync Active:</span>
                <span className="font-mono font-bold">${initialHardwareSubtotal.toLocaleString()} added to hardware configured</span>
              </div>
            )}

            {/* Cost Summary Box */}
            <div className="bg-gray-950 rounded-2xl p-5 border border-gray-850 space-y-3 font-mono text-xs">
              <div className="flex justify-between text-gray-500 border-b border-gray-900 pb-2">
                <span>Combined Hardware Configured:</span>
                <span className="text-white font-semibold">${calculatedTotals.hardwareTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500 border-b border-gray-900 pb-2">
                <span>Cabling & Physical Implementation (12%):</span>
                <span className="text-white font-semibold">${calculatedTotals.deploymentFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400 border-b border-gray-900 pb-2 font-bold text-sm">
                <span>One-time Setup Total:</span>
                <span className="text-orange-400">${calculatedTotals.totalSetupFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400 font-bold text-sm">
                <span>Monthly Recurring Maintenance SLA:</span>
                <span className="text-emerald-400">${calculatedTotals.monthlyCost.toLocaleString()}/mo</span>
              </div>
            </div>

          </div>
        </div>

        {/* PROPOSAL REGISTRATION FORM / SUBMISSION DISPLAY (Column 8-12) */}
        <div className="lg:col-span-12 xl:col-span-5">
          {!proposalSubmitted ? (
            /* Contact Form matching screen 2 */
            <form onSubmit={handleFormSubmit} className="bg-gray-900/35 border border-gray-800 p-6 sm:p-8 rounded-3xl space-y-6" id="quote-submission-contact-form">
              <div className="space-y-1">
                <h3 className="font-display text-white text-base font-semibold">Service Request & Contact Form</h3>
                <p className="text-gray-400 text-xs">
                  Fill in credentials below to receive an official PDF-style quote proposal output directly.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">CONTACT NAME</label>
                  <input
                    type="text"
                    required
                    value={personName}
                    onChange={(e) => setPersonName(e.target.value)}
                    placeholder="e.g. Sarah Connor"
                    className="w-full bg-gray-950 border border-gray-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">COMPANY / HOTEL NAME</label>
                  <input
                    type="text"
                    required
                    value={corpName}
                    onChange={(e) => setCorpName(e.target.value)}
                    placeholder="e.g. Marina Suites"
                    className="w-full bg-gray-950 border border-gray-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">BUSINESS EMAIL ADDRESS</label>
                  <input
                    type="email"
                    required
                    value={corpEmail}
                    onChange={(e) => setCorpEmail(e.target.value)}
                    placeholder="sarah@corp.com"
                    className="w-full bg-gray-950 border border-gray-800 focus:border-orange-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 outline-none transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-slate-950 font-mono text-xs font-extrabold py-3.5 rounded-xl shadow-lg transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    COMPILING QUOTE INVOICE PROPOSAL...
                  </>
                ) : (
                  <>
                    <FileText className="w-3.5 h-3.5" />
                    GENERATE FORMAL PROPOSAL
                  </>
                )}
              </button>
            </form>
          ) : (
            /* RENDER PRINTABLE SYSTEM QUOTATION PROPOSAL INVOICE */
            <div className="space-y-6">
              <div className="bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl flex items-center gap-2 text-emerald-400 text-sm">
                <CheckCircle className="w-5 h-5 flex-none" />
                <span>Proposal compiled. Download document below:</span>
              </div>

              <div className="bg-white text-gray-950 p-6 rounded-2xl relative space-y-4 font-mono text-[11px] shadow-2xl" id="proposal-printable-sheet">
                
                {/* PDF Header mockup */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-200 pb-3 gap-3">
                  <Logo size="xs" variant="hybrid" lightBg={true} />
                  <span className="font-semibold text-[10px] text-gray-500">ESTIMATE: #CDP-Q-{Math.floor(10000 + Math.random() * 90000)}</span>
                </div>

                <div className="space-y-1 border-b border-gray-200 pb-3 text-gray-800">
                  <h3 className="font-display font-bold text-lg text-gray-950 leading-tight">OFFICIAL INFRASTRUCTURE PROPOSAL</h3>
                  <p><span className="text-gray-400">CLIENT CO:</span> {corpName}</p>
                  <p><span className="text-gray-400">CONTACT:</span> {personName} // {corpEmail}</p>
                  <p><span className="text-gray-400">ENG TEAM:</span> CDP Certified Solutions Engineers</p>
                  <p><span className="text-gray-400">DATE:</span> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>

                {/* Scope breakdown list */}
                <div className="space-y-1.5 border-b border-gray-200 pb-3 text-gray-800">
                  <p className="font-bold text-gray-950 text-[10px]">CONFIGURED EQUIPMENT LINE SHEETS:</p>
                  {workstationCount > 0 && <p className="flex justify-between"><span>▪ {workstationCount}x GPU Active Workstations</span> <span>${(workstationCount * 1500).toLocaleString()}</span></p>}
                  {cctvCount > 0 && <p className="flex justify-between"><span>▪ {cctvCount}x CCTV 4K Zoning Security Cores</span> <span>${(cctvCount * 450).toLocaleString()}</span></p>}
                  {wifiCount > 0 && <p className="flex justify-between"><span>▪ {wifiCount}x Wi-Fi 6E Managed Access Points</span> <span>${(wifiCount * 750).toLocaleString()}</span></p>}
                  {serverCount > 0 && <p className="flex justify-between"><span>▪ {serverCount}x PowerVault Redundant Server Stacks</span> <span>${(serverCount * 4000).toLocaleString()}</span></p>}
                  {initialHardwareSubtotal > 0 && <p className="flex justify-between font-bold"><span>▪ Chosen Cart Items Catalog Sync</span> <span>${initialHardwareSubtotal.toLocaleString()}</span></p>}
                </div>

                <div className="space-y-1.5 border-b border-gray-200 pb-3 text-gray-800 font-bold">
                  <p className="flex justify-between text-gray-500"><span>Hardware Subtotal:</span> <span>${calculatedTotals.hardwareTotal.toLocaleString()}</span></p>
                  <p className="flex justify-between text-gray-500"><span>Cabling, Routing & Config setup:</span> <span>${calculatedTotals.deploymentFee.toLocaleString()}</span></p>
                  <p className="flex justify-between text-gray-950 text-xs border-t border-gray-100 pt-1.5"><span>One-time Setup Total:</span> <span>${calculatedTotals.totalSetupFee.toLocaleString()}</span></p>
                  <p className="flex justify-between text-emerald-700 text-xs mt-1"><span>Monthly SLA Care ({slaTier.toUpperCase()}):</span> <span>${calculatedTotals.monthlyCost.toLocaleString()}/mo</span></p>
                </div>

                <p className="text-[9px] text-gray-400 leading-normal font-sans italic pt-1">
                  *This estimate proposal remains legally binding for 30 business days. Implementation timeline will be scheduled within 5 of contract sign-off.
                </p>
              </div>

              {/* Action layout */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 bg-gray-950 border border-gray-800 hover:border-gray-700 text-gray-300 text-xs font-mono py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Quote Proposal
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="flex-1 bg-orange-950/60 hover:bg-orange-500 hover:text-slate-950 text-orange-400 text-xs font-mono py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Reconfigure Estimator
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* OFFICE HEADQUARTERS & DIRECT HELPLINES (Image 2 right panel mockup) */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-gray-900 pt-16 items-center">
        
        {/* Office details (Column 1-5) */}
        <div className="md:col-span-5 space-y-6">
          <div className="space-y-1">
            <span className="font-mono text-xs text-orange-400 uppercase tracking-widest block font-bold">PHYSICAL HQ LOCATIONS</span>
            <h2 className="font-display font-medium text-white text-2xl tracking-tight">CDP Technical HQ</h2>
          </div>

          <div className="space-y-4">
            {/* Headquarters */}
            <div className="flex gap-3 items-start">
              <MapPin className="w-4 h-4 text-orange-400 mt-1 flex-none" />
              <div>
                <h4 className="font-semibold text-gray-200 text-xs">CDP Head Office Operations</h4>
                <p className="text-gray-400 text-xs leading-relaxed mt-0.5">
                  128/9 Sukhumvit Corporate Towers, 22nd Floor, Klong Toey, Bangkok 10110, Thailand
                </p>
              </div>
            </div>

            {/* Direct Helpline */}
            <div className="flex gap-3 items-start">
              <Phone className="w-4 h-4 text-orange-400 mt-1 flex-none" />
              <div>
                <h4 className="font-semibold text-gray-200 text-xs">Technical Support Direct Line No.</h4>
                <p className="text-gray-400 text-xs leading-relaxed mt-0.5">
                  +66 (0) 2 123-4567 // Priority SLA Toll-Free: 1800-456-999
                </p>
              </div>
            </div>

            {/* Support Email */}
            <div className="flex gap-3 items-start">
              <Mail className="w-4 h-4 text-orange-400 mt-1 flex-none" />
              <div>
                <h4 className="font-semibold text-gray-200 text-xs">Engineering Support Inboxes</h4>
                <p className="text-gray-400 text-xs leading-relaxed mt-0.5">
                  support@cdptechsolution.com // projects@cdptechsolution.com
                </p>
              </div>
            </div>

            {/* Operation Hours */}
            <div className="flex gap-3 items-start">
              <Clock className="w-4 h-4 text-orange-400 mt-1 flex-none" />
              <div>
                <h4 className="font-semibold text-gray-200 text-xs">Support Operations Operating Hours</h4>
                <p className="text-gray-400 text-xs leading-relaxed mt-0.5">
                  Walk-ins: Monday - Friday 09:00 - 18:00 // SLA Remote care active 24/7/365
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MAP PLACEHOLDER / TECH LOGIC GRAPHICS (Column 6-12) */}
        <div className="md:col-span-7 bg-black border border-gray-850 h-[280px] rounded-3xl relative overflow-hidden flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-950/20 to-transparent pointer-events-none" />
          {/* Simulated blueprint map wireframe */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.15)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          <div className="z-10 text-center space-y-4 max-w-sm">
            <Globe className="w-10 h-10 text-orange-500 animate-spin flex mx-auto" style={{ animationDuration: '40s' }} />
            <div className="space-y-1">
              <span className="font-mono text-[9px] text-orange-400 uppercase tracking-widest font-bold">GEOLOCATION RECONNAISSANCE SYNCED</span>
              <p className="font-display font-medium text-white text-xs">HQ Coordinates: 13.7367° N, 100.5604° E</p>
              <p className="text-gray-500 text-[10px] leading-relaxed">
                CDP structural fiber coverage covers key corporate business parks and hospitality resort coastlines seamlessly.
              </p>
            </div>
          </div>

          <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-gray-700" />
          <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-gray-700" />
          <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-gray-700" />
          <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-gray-700" />
        </div>

      </section>

      {/* PARTNER LOGO BAR (Screenshot 2 bottom slider) */}
      <section className="border-t border-gray-900 pt-12 text-center space-y-6">
        <span className="font-mono text-[10px] text-gray-500 tracking-wider block uppercase font-bold">
          OUR SECURE ALLIANCE SYSTEM INTEGRATION PARTNERS
        </span>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70">
          {PARTNERS.map(partner => (
            <div key={partner.name} className="flex flex-col items-center">
              <span className="font-display font-bold text-gray-400 hover:text-orange-400 transition text-sm sm:text-base tracking-widest">
                {partner.logo}
              </span>
              <span className="font-mono text-[8px] text-gray-600 tracking-wide mt-1 uppercase">
                {partner.name.split(' ')[0]} Active
              </span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
