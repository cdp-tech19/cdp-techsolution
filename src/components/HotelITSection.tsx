import React, { useState } from 'react';
import { HOTEL_SUCCESS_STORIES } from '../data';
import { Radio, Users, Cpu, FileClock, LayoutDashboard, ChevronRight, CheckCircle, Smartphone, Wifi, Server, Check } from 'lucide-react';

export default function HotelITSection() {
  const [activeStory, setActiveStory] = useState(0);
  const [activeBlueprintNode, setActiveBlueprintNode] = useState<'guest-room' | 'mdf-server' | 'pms-front' | 'outdoors'>('mdf-server');
  
  // Site survey form states
  const [surveyHotelName, setSurveyHotelName] = useState('');
  const [surveyRooms, setSurveyRooms] = useState(50);
  const [surveyPms, setSurveyPms] = useState('Opera PMS');
  const [surveyNotes, setSurveyNotes] = useState('');
  const [surveySubmitted, setSurveySubmitted] = useState(false);

  // Nodes for interactive Blueprint Map
  const blueprintNodes = {
    'mdf-server': {
      title: 'MDF Central Server Room',
      ports: 'Port 1-48 Stack Gigabit',
      hardware: 'Dell PowerVault ME5 Array + UDM Pro Gateways',
      status: 'OPERATIONAL // 10 Gbps Active Fibers',
      diagnostics: 'Thermal load is 22C, Backup batteries on grid standby, SLA automated alert rules armed.',
      coords: { x: '35%', y: '45%' }
    },
    'guest-room': {
      title: 'Premium Guest Room Ecosystem',
      ports: 'Wi-Fi AP VLAN 100 Isolation',
      hardware: 'In-room Wi-Fi 6 APs + Smart IPTV Nodes',
      status: 'HEALTHY // Client isolate active',
      diagnostics: 'VLAN broadcast limits 128kbps, guest keycard locks reporting 100% sync on Opera gateway database.',
      coords: { x: '68%', y: '28%' }
    },
    'pms-front': {
      title: 'Front Desk & Opera PMS Sync',
      ports: 'Port 14 Back-office VLAN 30',
      hardware: 'Workstation Terminal Nodes + Keycard Encoders',
      status: 'CONNECTED // Realtime SQL Sync',
      diagnostics: 'Oracle Opera Cloud latency is 14ms (OPTIMAL), key encoder drivers responding correctly.',
      coords: { x: '18%', y: '65%' }
    },
    'outdoors': {
      title: 'Outdoor Pool Deck Access Point',
      ports: 'Port 8 PoE++ Weatherproof Switch Stack',
      hardware: 'IP67 High Throughput Radios (UniFi G5/Meraki)',
      status: 'HIGH LOAD // Channel 36 DFS Scan active',
      diagnostics: 'Active clients connected: 74, bandwidth rate aggregate: 340 Mbps, RF interference floor is low.',
      coords: { x: '82%', y: '75%' }
    }
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!surveyHotelName) {
      alert('Please input a Hotel / Resort Name.');
      return;
    }
    setSurveySubmitted(true);
  };

  const handleResetSurvey = () => {
    setSurveyHotelName('');
    setSurveyRooms(50);
    setSurveyPms('Opera PMS');
    setSurveyNotes('');
    setSurveySubmitted(false);
  };

  return (
    <div id="hotel-it-section" className="pt-24 pb-16 px-4 max-w-7xl mx-auto space-y-16 relative">
      {/* Background radial highlight */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl -z-10" />

      {/* Header section representing Image 3 */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="font-mono text-xs text-indigo-400 tracking-widest uppercase">
          HOSPITALITY SYSTEM ARCHITECTS
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-white tracking-tight leading-tight">
          Elevating Guest Experiences <br />Through Seamless IT Solutions
        </h1>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          Zero guest complaints. 100% hotel system synchronization. We engineer robust, isolated networks bridging Wi-Fi access, Oracle Opera PMS, IPTV channels, and modern digital locks.
        </p>
      </div>

      {/* INTERACTIVE BLUEPRINT MAP WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-gray-900/30 border border-gray-800 p-6 sm:p-8 rounded-3xl">
        
        {/* Dynamic Vector Blueprint Box (Column 1-7) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-mono text-gray-400 font-semibold uppercase tracking-wider">
              INTERACTIVE HOSPITALITY TOPOLOGY MAP
            </span>
            <span className="text-[10px] font-mono text-indigo-400 animate-pulse uppercase tracking-widest">
              ● CLICK NODE TO PIN DIAGNOSTICS
            </span>
          </div>

          {/* SVG/Styled interactive blueprint canvas */}
          <div className="relative bg-black border border-gray-850 rounded-2xl h-[340px] overflow-hidden flex items-center justify-center">
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.1)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

            {/* Simulated Architectural Floor Blueprint Lines */}
            <svg className="absolute inset-0 w-full h-full stroke-gray-900 stroke-1 fill-none opacity-40 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer boundary room lines */}
              <rect x="50" y="40" width="540" height="260" rx="8" />
              <line x1="200" y1="40" x2="200" y2="300" />
              <line x1="420" y1="40" x2="420" y2="300" />
              <line x1="50" y1="160" x2="200" y2="160" />
              <line x1="420" y1="180" x2="590" y2="180" />
              {/* Doors arcs */}
              <path d="M 200,100 A 30,30 0 0,1 230,130" />
              <path d="M 420,240 A 30,30 0 0,0 390,210" />
            </svg>

            {/* Labels overlay inside blueprint rooms */}
            <div className="absolute top-10 left-16 text-[9px] font-mono text-gray-700 select-none">MDF SERVER ROOM</div>
            <div className="absolute top-10 right-24 text-[9px] font-mono text-gray-700 select-none">PREMIUM GUEST ROOMS</div>
            <div className="absolute bottom-12 left-16 text-[9px] font-mono text-gray-700 select-none">RECEPTION & PMS</div>
            <div className="absolute bottom-12 right-16 text-[9px] font-mono text-gray-700 select-none">OUTDOOR RESORT AREA</div>

            {/* Connection routing lines between dynamic nodes */}
            <svg className="absolute inset-0 w-full h-full stroke-indigo-500/30 stroke-1 stroke-dasharray-4 fill-none pointer-events-none">
              <path d="M 245,153 L 476,95" strokeDasharray="3,3" />
              <path d="M 245,153 L 126,221" strokeDasharray="3,3" />
              <path d="M 245,153 L 574,255" strokeDasharray="3,3" />
            </svg>

            {/* Dynamic Coordinates Rendered clickable Nodes */}
            {Object.entries(blueprintNodes).map(([key, value]) => {
              const belongs = key === activeBlueprintNode;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveBlueprintNode(key as any)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                  style={{ top: value.coords.y, left: value.coords.x }}
                >
                  {/* Glowing pulse aura */}
                  <span className={`absolute inline-flex h-7 w-7 rounded-full -top-1.5 -left-1.5 transition duration-300 ${
                    belongs ? 'bg-indigo-400/20 animate-ping' : 'bg-transparent group-hover:bg-gray-800/10'
                  }`} />
                  
                  {/* Marker dot */}
                  <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    belongs 
                      ? 'bg-indigo-500 border-indigo-400 text-gray-950 scale-110 shadow-lg shadow-indigo-500/50' 
                      : 'bg-gray-950 border-gray-700 text-indigo-400 group-hover:border-indigo-400'
                  }`}>
                    {key === 'mdf-server' && <Server className="w-2.5 h-2.5" />}
                    {key === 'guest-room' && <Smartphone className="w-2.5 h-2.5" />}
                    {key === 'pms-front' && <Users className="w-2.5 h-2.5" />}
                    {key === 'outdoors' && <Wifi className="w-2.5 h-2.5" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Node Diagnostics and parameters (Column 8-12) */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-5">
          <div className="bg-gray-950 border border-gray-850 p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-850">
              <span className="font-mono text-[10px] text-indigo-400 font-bold uppercase tracking-widest bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-800/30">
                ACTIVE PORT DYNAMIC SPECS
              </span>
              <span className="font-mono text-[10px] text-emerald-400 uppercase">SYS SECURE</span>
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-white font-medium text-lg leading-tight">
                {blueprintNodes[activeBlueprintNode].title}
              </h3>
              <p className="font-mono text-xs text-indigo-400 mt-1">
                {blueprintNodes[activeBlueprintNode].status}
              </p>
            </div>

            <div className="space-y-3 pt-2 text-xs font-mono">
              <div className="flex justify-between text-gray-500 py-1 border-b border-gray-900">
                <span>Hardware Core:</span>
                <span className="text-gray-300 text-right">{blueprintNodes[activeBlueprintNode].hardware}</span>
              </div>
              <div className="flex justify-between text-gray-500 py-1 border-b border-gray-900">
                <span>Network Interfaces:</span>
                <span className="text-gray-300 text-right">{blueprintNodes[activeBlueprintNode].ports}</span>
              </div>
              
              <div className="pt-2">
                <span className="text-gray-500 block uppercase text-[10px]">VERIFIED DIAGNOSTIC LOGS:</span>
                <p className="font-sans text-xs text-gray-400 leading-relaxed mt-1 italic">
                  "{blueprintNodes[activeBlueprintNode].diagnostics}"
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* PORTFOLIO & SUCCESS STORIES */}
      <section className="space-y-8 border-t border-gray-900 pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="font-mono text-xs text-indigo-400 tracking-wider">VERIFIED IN-FIELD CASE STUDIES</span>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-white tracking-tight">
              Hotel Success Stories
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm">
              Explore how CDP TechSolution transformed resort reviews with dense Wi-Fi backhauls and database syncs.
            </p>
          </div>

          {/* Toggle buttons */}
          <div className="flex gap-2">
            {HOTEL_SUCCESS_STORIES.map((story, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStory(idx)}
                className={`px-4 py-2 text-xs font-mono rounded-xl tracking-wider select-none border transition duration-300 cursor-pointer ${
                  activeStory === idx
                    ? 'bg-indigo-950 border-indigo-500 text-indigo-300 font-semibold'
                    : 'bg-gray-900/40 border-gray-800 text-gray-400 hover:text-white'
                }`}
              >
                STORY {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Success Story layout and metrics block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-gray-900/10 border border-gray-800 rounded-3xl overflow-hidden p-6 sm:p-8">
          
          {/* Side Texts */}
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-[10px] text-indigo-400 uppercase tracking-widest block font-bold">
                {HOTEL_SUCCESS_STORIES[activeStory].location} // {HOTEL_SUCCESS_STORIES[activeStory].rooms} Rooms
              </span>
              <h3 className="font-display font-medium text-white text-xl sm:text-2xl leading-tight">
                {HOTEL_SUCCESS_STORIES[activeStory].hotelName}
              </h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-red-400 block font-bold">THE HARD CHALLENGE:</span>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed italic pr-2">
                  "{HOTEL_SUCCESS_STORIES[activeStory].challenge}"
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-[9px] text-emerald-400 block font-bold">IMPLEMENTED SOLUTION:</span>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-sans pr-2">
                  {HOTEL_SUCCESS_STORIES[activeStory].solution}
                </p>
              </div>
            </div>

            {/* Performance Stats list */}
            <div className="border-t border-gray-800 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-0.5">
                <span className="text-xl sm:text-2xl font-bold font-display text-white">99.9%</span>
                <p className="font-mono text-[10px] text-gray-500 uppercase leading-tight">Network Availability</p>
              </div>
              <div className="space-y-0.5">
                <span className="text-xl sm:text-2xl font-bold font-display text-indigo-400">+47%</span>
                <p className="font-mono text-[10px] text-gray-500 uppercase leading-tight">Guest satisfaction reviews</p>
              </div>
              <div className="space-y-0.5">
                <span className="text-xl sm:text-2xl font-bold font-display text-emerald-400">55%</span>
                <p className="font-mono text-[10px] text-gray-500 uppercase leading-tight">Fast Client Intake</p>
              </div>
            </div>
          </div>

          {/* Story Picture frame */}
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-gray-950 border border-gray-850">
            <img
              src={HOTEL_SUCCESS_STORIES[activeStory].imageUrl}
              alt={HOTEL_SUCCESS_STORIES[activeStory].hotelName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <span className="font-mono text-[10px] text-indigo-400 font-bold uppercase tracking-wider">SUCCESS PROJECTION</span>
              <p className="text-white text-xs mt-0.5">Verified installation profile under CDP support contract.</p>
            </div>
          </div>

        </div>
      </section>

      {/* HOSPITALITY CONSULTATION FORM - SITE SURVEY REQUEST */}
      <section className="bg-gradient-to-tr from-gray-950 via-gray-900/60 to-indigo-950/20 border border-indigo-500/10 rounded-3xl p-6 sm:p-10 relative overflow-hidden">
        
        {!surveySubmitted ? (
          <form onSubmit={handleSurveySubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="hotel-survey-survey-form">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs text-indigo-400 font-bold tracking-widest uppercase">
                GREENFIELD SITE SURVEYS
              </span>
              <h3 className="font-display font-medium text-white text-xl sm:text-2xl">
                Book a Hospitality IT Site Survey
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Schedule a professional spectrum analyze and PMS network audit. We verify active copper wiring, fiber uplinks, firewall configurations, and guest signal density.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">HOTEL/RESORT NAME</label>
                  <input
                    type="text"
                    required
                    value={surveyHotelName}
                    onChange={(e) => setSurveyHotelName(e.target.value)}
                    placeholder="e.g. Emerald Lagoon Resort"
                    className="w-full bg-gray-950 border border-gray-800 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 outline-none transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">PMS DATABASE HOST</label>
                  <select
                    value={surveyPms}
                    onChange={(e) => setSurveyPms(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-800 focus:border-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none"
                  >
                    <option value="Opera PMS">Oracle Opera PMS</option>
                    <option value="Infor HMS">Infor HMS</option>
                    <option value="Cloudbeds">Cloudbeds Suite</option>
                    <option value="Hotelogix">Hotelogix / Custom PMS</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">NUMBER OF GUEST ROOMS ({surveyRooms})</label>
                  <input
                    type="range"
                    min="10"
                    max="600"
                    step="10"
                    value={surveyRooms}
                    onChange={(e) => setSurveyRooms(Number(e.target.value))}
                    className="w-full accent-indigo-500 h-1 bg-gray-950 rounded cursor-pointer mt-3"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">PRIMARY SYSTEM FRUSTRATIONS</label>
                  <input
                    type="text"
                    value={surveyNotes}
                    onChange={(e) => setSurveyNotes(e.target.value)}
                    placeholder="e.g. WiFi dropping near pool, IPTV cuts"
                    className="w-full bg-gray-950 border border-gray-800 focus:border-indigo-500 rounded-xl px-4 py-2 text-xs text-white placeholder-gray-600 outline-none transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-semibold py-3 rounded-xl shadow-lg transition duration-300 cursor-pointer uppercase tracking-wider"
              >
                Deploy Site Survey Specialist
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4 max-w-lg mx-auto" id="survey-success-card">
            <div className="w-12 h-12 bg-indigo-950 border border-indigo-800 text-indigo-400 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-display text-white text-lg font-medium">Hotel Site Survey Requested</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              We received survey requests for **{surveyHotelName}** ({surveyRooms} rooms, syncing with {surveyPms}). Our certified hospitality technician will contact your engineering desk within 4 hours to arrange spectrum diagnostics.
            </p>
            <button
              onClick={handleResetSurvey}
              className="bg-gray-900 border border-gray-850 text-[11px] font-mono hover:bg-gray-850 px-4 py-2 text-gray-300 rounded-xl cursor-pointer"
            >
              Configure Another Audit Request
            </button>
          </div>
        )}

      </section>

    </div>
  );
}
