import { ActiveTab, Product } from '../types';
import { ENTERPRISE_PRODUCTS } from '../data';
import ThreeNetBackground from './ThreeNetBackground';
import ThreeDeviceViewer from './ThreeDeviceViewer';
import { ShieldCheck, HardDrive, Cpu, HelpCircle, ArrowRight, Activity, Server, Radio, Wrench, ChevronRight } from 'lucide-react';

interface HomeSectionProps {
  setActiveTab: (tab: ActiveTab) => void;
  onAddProductToQuoteList: (product: Product) => void;
}

export default function HomeSection({ setActiveTab, onAddProductToQuoteList }: HomeSectionProps) {
  const featured = ENTERPRISE_PRODUCTS.filter(p => p.featured).slice(0, 3);

  return (
    <div id="home-section" className="relative w-full">
      {/* 3D WebGL Constellation Network Background */}
      <ThreeNetBackground />

      {/* Hero Banner Section */}
      <section className="relative pt-24 pb-16 px-4 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 min-h-[85vh]">
        <div className="flex-1 space-y-6 text-left z-10 w-full">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-950/30 to-blue-950/20 border border-orange-500/25 px-3 py-1.5 rounded-full shadow-sm shadow-orange-550/5">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-orange-400 tracking-wider">
              ENTERPRISE SERVICES & INTEGRATION ENGINE
            </span>
          </div>

          <h1 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-none">
            Empowering Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-500 to-orange-500 font-bold">
              Digital Infrastructure
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl font-normal">
            CDP TechSolution provides surgical hardware repair services, advanced CCTV mapping, certified Layer-3 network designs, and SLA-backed hotel IT systems for high-performance corporations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => setActiveTab('contact')}
              id="hero-cta-quote"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-450 hover:to-amber-550 text-slate-950 font-mono text-xs font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-orange-500/10 hover:shadow-orange-500/25 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer border border-orange-400/20"
            >
              GET INSTANT QUOTE PROPOSAL
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>
            <button
              onClick={() => setActiveTab('hardware')}
              id="hero-cta-hardware"
              className="flex items-center justify-center gap-2 bg-slate-950 border border-slate-800 hover:border-orange-550/40 hover:bg-slate-900 text-gray-200 hover:text-orange-400 font-mono text-xs font-medium px-6 py-3.5 rounded-xl transition-all duration-300 cursor-pointer"
            >
              EXPLORE DEVICE CATALOG
            </button>
          </div>
        </div>

        {/* Hero Interactive 3D Server Preview block */}
        <div className="w-full md:w-[400px] z-10 flex flex-col gap-3">
          <ThreeDeviceViewer deviceType="server" />
          <div className="flex justify-between px-2 font-mono text-[10px] text-gray-500">
            <span>SYS_LOC: 127.0.0.1:3000</span>
            <span className="text-orange-500">ORANGE CORE SYNCED (STABLE)</span>
          </div>
        </div>
      </section>

      {/* Dynamic Performance Metrics */}
      <section className="bg-gray-950/70 border-y border-gray-900 backdrop-blur-md py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center justify-center text-center p-4" id="stat-years">
            <span className="font-display text-4xl sm:text-5xl font-bold bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              12+
            </span>
            <span className="text-xs sm:text-sm font-mono text-gray-400 mt-1 uppercase tracking-wider">
              Years in Market
            </span>
          </div>
          <div className="flex flex-col items-center justify-center text-center p-4" id="stat-projects">
            <span className="font-display text-4xl sm:text-5xl font-bold bg-gradient-to-r from-sky-450 to-blue-500 bg-clip-text text-transparent">
              850+
            </span>
            <span className="text-xs sm:text-sm font-mono text-gray-400 mt-1 uppercase tracking-wider">
              Projects Completed
            </span>
          </div>
          <div className="flex flex-col items-center justify-center text-center p-4" id="stat-sla">
            <span className="font-display text-4xl sm:text-5xl font-bold bg-gradient-to-r from-teal-400 to-orange-400 bg-clip-text text-transparent">
              99.9%
            </span>
            <span className="text-xs sm:text-sm font-mono text-gray-400 mt-1 uppercase tracking-wider">
              SLA Uptime Active
            </span>
          </div>
          <div className="flex flex-col items-center justify-center text-center p-4" id="stat-support">
            <span className="font-display text-4xl sm:text-5xl font-bold bg-gradient-to-r from-orange-500 to-amber-550 bg-clip-text text-transparent">
              24/7
            </span>
            <span className="text-xs sm:text-sm font-mono text-gray-400 mt-1 uppercase tracking-wider">
              On-Call Support Operation
            </span>
          </div>
        </div>
      </section>

      {/* Core Enterprise Solutions Architecture Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="font-mono text-xs text-orange-400 tracking-widest uppercase">
            SLA-MANAGED CORE SERVICES
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-white tracking-tight">
            Integrated Solutions Built for Modern Scale
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            From emergency repairs to greenfield systems engineering, we lay secure foundational systems so your teams can build at full speed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Services Box 1 */}
          <div
            id="service-repair"
            onClick={() => setActiveTab('repairs')}
            className="group cursor-pointer bg-gray-900/40 hover:bg-gray-905/70 border border-gray-800 hover:border-orange-500/50 rounded-2xl p-6 transition-all duration-300 relative overflow-hidden"
          >
            <div className="mb-4 text-orange-400 bg-orange-950/50 border border-orange-900/40 w-12 h-12 rounded-xl flex items-center justify-center">
              <Wrench className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <h3 className="text-lg font-semibold text-white group-hover:text-orange-355 transition-colors duration-200">
              Enterprise Repair
            </h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Surgical micro-soldering, board re-flowing, custom bios flashing, and diagnostic processes for vital company computers.
            </p>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-orange-450 mt-4 group-hover:underline">
              Enter Repair Center <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Services Box 2 */}
          <div
            id="service-cctv"
            onClick={() => setActiveTab('contact')}
            className="group cursor-pointer bg-gray-900/40 hover:bg-gray-905/70 border border-gray-800 hover:border-emerald-500/50 rounded-2xl p-6 transition-all duration-300 relative overflow-hidden"
          >
            <div className="mb-4 text-emerald-400 bg-emerald-950/50 border border-emerald-900/40 w-12 h-12 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-lg font-semibold text-white group-hover:text-emerald-300 transition-colors duration-200">
              CCTV & Video Security
            </h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Dynamic camera zoning, smart AI recording nodes, perimeter lidar configurations, and durable security server backup array designs.
            </p>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-500 mt-4 group-hover:underline">
              Get Quote Setup <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Services Box 3 */}
          <div
            id="service-networking"
            onClick={() => setActiveTab('hardware')}
            className="group cursor-pointer bg-gray-900/40 hover:bg-gray-905/70 border border-gray-800 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-300 relative overflow-hidden"
          >
            <div className="mb-4 text-blue-400 bg-blue-950/50 border border-blue-900/40 w-12 h-12 rounded-xl flex items-center justify-center">
              <Server className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-300" />
            </div>
            <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors duration-200">
              Network & Servers
            </h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Layer 3 network matrices, dynamic corporate VLAN isolations, reliable SAN structures, and failover network configurations.
            </p>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-blue-400 mt-4 group-hover:underline">
              View Gear Catalog <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Services Box 4 */}
          <div
            id="service-hotel-it"
            onClick={() => setActiveTab('hotel-it')}
            className="group cursor-pointer bg-gray-900/40 hover:bg-gray-905/70 border border-gray-800 hover:border-indigo-500/50 rounded-2xl p-6 transition-all duration-300 relative overflow-hidden"
          >
            <div className="mb-4 text-indigo-400 bg-indigo-950/50 border border-indigo-900/40 w-12 h-12 rounded-xl flex items-center justify-center">
              <Radio className="w-5 h-5 group-hover:animate-pulse" />
            </div>
            <h3 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors duration-200">
              Hotel IT Outsourcing
            </h3>
            <p className="text-gray-400 text-sm mt-2 leading-relaxed">
              Fully customized hotel PMS channel mappings, keycard database connections, guest high-speed Wi-Fi portals, and IPTV services.
            </p>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-indigo-400 mt-4 group-hover:underline">
              Review Hotel Tech <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </section>

      {/* Retail Excellence Section representing image 1 & 4 */}
      <section className="bg-gray-950/35 py-20 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono text-xs text-orange-400 tracking-wider">PREMIUM PROCUREMENT DEPT</span>
              <h2 className="font-display text-3xl font-medium text-white tracking-tight">
                Retail Excellence: Certified Enterprise Gear
              </h2>
              <p className="text-gray-400 text-sm max-w-xl">
                We design and supply robust client workstations, secure network switches, high-throughput outdoor Wi-Fi, and visual NOC setups.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('hardware')}
              className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-orange-500/30 text-sm text-gray-300 px-5 py-2.5 rounded-xl transition duration-300 cursor-pointer"
            >
              Check Full Shopping Catalog
              <ArrowRight className="w-4 h-4 text-orange-400" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((product) => (
              <div
                key={product.id}
                className="bg-gray-900/40 border border-gray-800/80 rounded-2xl overflow-hidden hover:border-orange-500/20 transition duration-300 flex flex-col justify-between"
              >
                <div className="relative h-48 overflow-hidden bg-gray-950 group">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute top-3 left-3 bg-orange-950/90 border border-orange-800/40 px-2.5 py-1 rounded text-[10px] font-mono text-orange-400 font-semibold uppercase tracking-wider">
                    {product.brand}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-orange-400 tracking-wider uppercase">
                      {product.category}
                    </span>
                    <h3 className="text-base font-semibold text-white mt-1 group-hover:text-orange-400 transition duration-300">
                      {product.name}
                    </h3>
                    <p className="text-gray-400 text-xs mt-2 line-clamp-2 font-normal">
                      {product.description}
                    </p>

                    <div className="mt-4 pt-4 border-t border-gray-800/60">
                      <p className="font-mono text-xs text-gray-400 font-semibold mb-1">KEY SPECS:</p>
                      <ul className="text-[11px] text-gray-500 font-mono space-y-1">
                        {product.specifications.slice(0, 2).map((s, idx) => (
                          <li key={idx} className="truncate">
                            ▪ {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-800/60 flex items-center justify-between">
                    <span className="font-mono text-lg font-bold text-slate-100">
                      ${product.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => onAddProductToQuoteList(product)}
                      className="bg-orange-950/60 border border-orange-800/40 text-xs text-orange-400 hover:bg-orange-500 hover:text-slate-950 py-1.5 px-3 rounded-lg font-mono tracking-wide transition duration-300 cursor-pointer"
                    >
                      + ADD TO QUOTE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unified Security & Networking Lifecycle Checklist Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto border-t border-gray-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-xs text-orange-400 tracking-widest uppercase">
              STRATEGIC METHODOLOGY
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-white tracking-tight">
              Unified Security & <br />Networking Systems
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              We design digital frameworks where performance coexists with bulletproof perimeter security layers. Zero bottlenecks, zero security weak links.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex gap-3">
                <div className="flex-none font-mono text-xs text-orange-400 border border-orange-800/30 bg-orange-950/40 rounded-full w-8 h-8 flex items-center justify-center">
                  01
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Architectural System Blueprinting</h4>
                  <p className="text-gray-500 text-xs mt-1">We run extensive RF spectrum sweeps and bandwidth load simulations before single cable is crimped.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-none font-mono text-xs text-orange-400 border border-orange-800/30 bg-orange-950/40 rounded-full w-8 h-8 flex items-center justify-center">
                  02
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Expert Field Cabling & Deployment</h4>
                  <p className="text-gray-500 text-xs mt-1">Fluke-certified deployment engineers handle fiber splicing, high-density AP mounts, and server racks cleanly.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-none font-mono text-xs text-orange-400 border border-orange-800/30 bg-orange-950/40 rounded-full w-8 h-8 flex items-center justify-center">
                  03
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Managed 24/7 SLA Engineering</h4>
                  <p className="text-gray-500 text-xs mt-1">Continuously backed by live syslog alerts, auto-failover routers, and immediate priority responses.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <ThreeDeviceViewer deviceType="network" />
            <ThreeDeviceViewer deviceType="security" />
          </div>
        </div>
      </section>

      {/* CTA Box Section */}
      <section className="bg-gradient-to-br from-cyan-950/15 via-slate-950/10 to-orange-950/20 border border-orange-500/20 rounded-3xl p-8 sm:p-12 mb-20 max-w-7xl mx-auto mx-4 text-center space-y-6 relative overflow-hidden backdrop-blur-md">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.06)_0%,transparent_70%)] pointer-events-none" />
        
        <h2 className="font-display text-2xl sm:text-3xl font-medium text-white tracking-tight">
          Ready to Secure Your Digital Future?
        </h2>
        <p className="text-gray-400 text-sm max-w-xl mx-auto">
          Contact our structural engineers today to map out premium networks, establish surgical PC repair pipelines, or integrate modern PMS hospitality networks.
        </p>

        <div className="pt-2">
          <button
            onClick={() => setActiveTab('contact')}
            className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-slate-950 font-mono font-medium text-xs font-bold px-8 py-3.5 rounded-xl tracking-wide transition duration-300 shadow-xl cursor-pointer inline-flex items-center gap-2"
          >
            CONNECT WITH OUR EXPERTS NOW
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      </section>
    </div>
  );
}
