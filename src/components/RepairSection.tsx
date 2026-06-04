import React, { useState } from 'react';
import { RepairRequest } from '../types';
import { Wrench, ShieldAlert, Cpu, Hammer, FileText, CheckCircle2, Ticket, ChevronRight, RefreshCw, Printer } from 'lucide-react';

export default function RepairSection() {
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deviceType, setDeviceType] = useState<'Workstation' | 'Laptop' | 'Server/Network' | 'CCTV System' | 'Other'>('Workstation');
  const [urgency, setUrgency] = useState<'Standard' | 'Urgent' | 'Critical SLA'>('Standard');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  
  // Dynamic Ticket states
  const [createdTicket, setCreatedTicket] = useState<RepairRequest | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);

  // Available symptoms by device category
  const symptomCatalog = {
    Workstation: [
      'Failed power cycle (No signs of life)',
      'Blue screen (BSOD) under heavy rendering profile',
      'PCIe lane bandwidth drops / GPU communication logs failure',
      'Aggressive heating / thermal fan throttle limits reached',
      'Corrupted custom UEFI firmware / BIOS brick logs'
    ],
    Laptop: [
      'No screen backlight / black panel feedback',
      'Liquid spills on internal circuitry',
      'Damaged logic board power control chip',
      'Continuous kernel panics & lockups'
    ],
    'Server/Network': [
      'Unmanaged SFP+ transceiver signal loss',
      'Active SAN volume integrity degradation',
      'Raid controller cache card supercap voltage fault',
      'Loopback congestion / rogue packet storms'
    ],
    'CCTV System': [
      'IP video stream packet drop / horizontal noise line artifact',
      'PTZ motor gear calibration lockup',
      'NVR storage bad-sector write fault alarms',
      'Infrared LED ring power driver failure'
    ],
    Other: [
      'General hardware logic failure',
      'Intermittent connection logs bottlenecking',
      'System unresponsiveness under load benchmarks'
    ]
  };

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !email) {
      alert('Please fill in Name and Email variables.');
      return;
    }

    setIsRegistering(true);

    setTimeout(() => {
      const generatedTicket: RepairRequest = {
        id: `CDP-R-${Math.floor(100000 + Math.random() * 900000)}`,
        clientName,
        email,
        phone,
        deviceType,
        urgency,
        description: description || 'No secondary notes supplied.',
        symptoms: selectedSymptoms.length > 0 ? selectedSymptoms : ['General Inspection requested'],
        status: 'Received',
        dateCreated: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      setCreatedTicket(generatedTicket);
      setIsRegistering(false);
    }, 900);
  };

  const handleResetForm = () => {
    setClientName('');
    setEmail('');
    setPhone('');
    setDeviceType('Workstation');
    setUrgency('Standard');
    setSelectedSymptoms([]);
    setDescription('');
    setCreatedTicket(null);
  };

  return (
    <div id="repair-section" className="pt-24 pb-16 px-4 max-w-7xl mx-auto space-y-12 relative">
      {/* Glow */}
      <div className="absolute top-40 left-10 w-80 h-80 bg-red-600/5 rounded-full blur-3xl -z-10" />

      {/* Title block */}
      <div className="border-b border-gray-800 pb-6 space-y-2">
        <span className="font-mono text-xs text-red-400 tracking-wider">CERTIFIED SYSTEM WORKSPACE</span>
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-white tracking-tight">
          Precision Repair Center
        </h1>
        <p className="text-gray-400 text-sm max-w-2xl">
          Authorized micro-soldering diagnostics, PCB reflowing, UEFI recovery, and complex SAN rebuilds managed by senior engineering specialists.
        </p>
      </div>

      {/* Grid of features from Screenshot 5 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Service 1 */}
        <div id="repair-service-1" className="bg-gray-900/40 border border-gray-800 p-6 rounded-2xl space-y-4">
          <div className="w-10 h-10 rounded-xl bg-red-950/50 border border-red-900/40 text-red-400 flex items-center justify-center">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <h3 className="text-base font-bold text-white">AI-Powered Tech Diagnostics</h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            Our workshop integrates high-precision thermal diagnostics. Thermal scans trace voltage leaks, bad logic resistors, and high resistance solder joints instantly under load.
          </p>
        </div>

        {/* Service 2 */}
        <div id="repair-service-2" className="bg-gray-900/40 border border-gray-800 p-6 rounded-2xl space-y-4">
          <div className="w-10 h-10 rounded-xl bg-orange-950/50 border border-orange-900/40 text-orange-400 flex items-center justify-center">
            <Hammer className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Logic Board Micro-Soldering</h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            Certified IPC-7711 specialists handle surgical BGA re-balling, damaged controller IC substitutions, split traces bridges, and logic power rail recoveries.
          </p>
        </div>

        {/* Service 3 */}
        <div id="repair-service-3" className="bg-gray-900/40 border border-gray-800 p-6 rounded-2xl space-y-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-950/50 border border-emerald-900/40 text-emerald-400 flex items-center justify-center">
            <Wrench className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Enterprise SAN & Hardware Care</h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            Unmanaged cluster recoveries, raid controller capacitor swaps, broken BIOS flashing, and networking hardware optical transceivers calibrations.
          </p>
        </div>

      </div>

      {/* INTERACTIVE COMPONENT - TROUBLESHOOT & REGISTER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Registration Form / active ticket view */}
        <div className="lg:col-span-7 bg-gray-900/25 border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-6">
          {!createdTicket ? (
            <form onSubmit={handleSubmitTicket} className="space-y-6" id="diagnostic-registration-form">
              <div className="space-y-1">
                <h2 className="font-display text-lg font-medium text-white">
                  Intelligent Intake & Booking Form
                </h2>
                <p className="text-gray-400 text-xs">
                  Fill in your corporate credentials. Select your hardware and choose matching failure symptoms below.
                </p>
              </div>

              {/* Grid Client details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">CLIENT CONTACT NAME</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 outline-none transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">CORPORATE EMAIL</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@corporation.com"
                    className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 outline-none transition"
                  />
                </div>
              </div>

              {/* Sizing options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-400 block">DEVICE TYPE</label>
                  <select
                    value={deviceType}
                    onChange={(e) => {
                      setDeviceType(e.target.value as any);
                      setSelectedSymptoms([]);
                    }}
                    className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-xl px-3 py-2.5 text-xs text-white outline-none transition"
                  >
                    <option value="Workstation">GPU Workstation</option>
                    <option value="Laptop">Enterprise Laptop</option>
                    <option value="Server/Network">Server Matrix / Switch</option>
                    <option value="CCTV System">CCTV Camera / NVR</option>
                    <option value="Other">Other ICT Equipment</option>
                  </select>
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-mono text-gray-400 block">DOWNTIME URGENCY</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Standard', 'Urgent', 'Critical SLA'].map(u => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setUrgency(u as any)}
                        className={`py-2 text-xs font-mono border rounded-xl tracking-wide cursor-pointer transition ${
                          urgency === u
                            ? 'bg-red-950/40 border-red-500 text-red-300 font-semibold'
                            : 'bg-gray-950 border-gray-850 hover:border-gray-700 text-gray-400'
                        }`}
                      >
                        {u.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Symptom Checkboxes Box */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-mono text-gray-400 block uppercase">
                  Select Observed Diagnostics / Symptoms ({deviceType})
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {symptomCatalog[deviceType].map(symptom => {
                    const isChecked = selectedSymptoms.includes(symptom);
                    return (
                      <div
                        key={symptom}
                        onClick={() => handleSymptomToggle(symptom)}
                        className={`flex gap-2.5 items-start p-3 bg-gray-950 border rounded-xl cursor-pointer select-none transition ${
                          isChecked ? 'border-red-500/70 bg-red-950/10' : 'border-gray-850 hover:border-gray-800'
                        }`}
                      >
                        <span className={`w-3.5 h-3.5 rounded border mt-0.5 flex items-center justify-center font-mono text-[9px] ${
                          isChecked ? 'bg-red-500 border-red-500 text-gray-950 font-bold' : 'border-gray-700'
                        }`}>
                          {isChecked && '✓'}
                        </span>
                        <span className="text-xs text-gray-300 leading-normal">{symptom}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Secondary Details block */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-gray-400 block">DESCRIPTION / BENCHMARK BEHAVIOR</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell our micromechanics about diagnostic errors, fault loop codes or circumstances before failure..."
                  rows={3}
                  className="w-full bg-gray-950 border border-gray-800 focus:border-red-500 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 outline-none transition resize-none"
                />
              </div>

              {/* Submit panel */}
              <button
                type="submit"
                disabled={isRegistering}
                className="w-full bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-mono text-xs font-semibold py-3.5 rounded-xl shadow-lg cursor-pointer transition duration-300 flex items-center justify-center gap-2"
              >
                {isRegistering ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    COMPILING INTAKE TICKET METADATA...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    SUBMIT TO MICRO-REPAIR INTAKE
                  </>
                )}
              </button>
            </form>
          ) : (
            /* PRINTABLE SUCCESS TICKET */
            <div className="space-y-6 pt-2" id="registered-repair-ticket">
              <div className="flex justify-between items-center bg-red-950/20 border border-red-900/30 p-4 rounded-2xl">
                <div className="flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-red-400" />
                  <span className="font-display font-medium text-white sm:text-lg">CDP Service Ticket Generated</span>
                </div>
                <span className="font-mono text-xs text-gray-400">STATUS: QUEUED STATUS</span>
              </div>

              {/* Ticket mockup sheet */}
              <div className="bg-gray-950 border border-gray-850 p-6 rounded-2xl relative space-y-4 font-mono text-xs">
                {/* Decorative cutouts */}
                <div className="absolute top-1/2 -left-3 w-6 h-6 bg-slate-950 rounded-full border border-gray-850" />
                <div className="absolute top-1/2 -right-3 w-6 h-6 bg-slate-950 rounded-full border border-gray-850" />

                <div className="flex justify-between border-b border-gray-850 pb-3">
                  <span className="font-bold text-red-400">CDP REPAIR TECH INTAKE</span>
                  <span className="text-gray-500">{createdTicket.id}</span>
                </div>

                <div className="space-y-1.5 text-gray-300 border-b border-gray-850 pb-3">
                  <p><span className="text-gray-500">CLIENT:</span> {createdTicket.clientName}</p>
                  <p><span className="text-gray-500">CONTACT:</span> {createdTicket.email} / {createdTicket.phone || 'NO_PHONE_REGISTERED'}</p>
                  <p><span className="text-gray-500">DEVICE:</span> {createdTicket.deviceType}</p>
                  <p><span className="text-gray-500">URGENCY:</span> <span className="text-red-400 font-bold">{createdTicket.urgency}</span></p>
                  <p><span className="text-gray-500">DATE INGESTED:</span> {createdTicket.dateCreated}</p>
                </div>

                <div className="space-y-1.5 border-b border-gray-850 pb-3">
                  <p className="text-gray-500">OBSERVED FAULT SYMPTOMS:</p>
                  <div className="space-y-1">
                    {createdTicket.symptoms.map((s, idx) => (
                      <p key={idx} className="text-gray-300 text-[11px] pl-2">▪ {s}</p>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 text-gray-400">
                  <p className="text-gray-500">DESCRIPTION NOTE:</p>
                  <p className="text-[11.5px] italic leading-normal font-sans text-gray-300">{createdTicket.description}</p>
                </div>

                <div className="pt-2 flex justify-between items-center text-[10px] text-gray-500 border-t border-gray-850/50">
                  <span>OPERATING CORES READY</span>
                  <span>VERIFIED DIAGNOSTIC ENGINE v4</span>
                </div>
              </div>

              {/* Action columns */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 bg-gray-990 border border-gray-800 hover:border-gray-700 text-gray-300 text-xs font-mono py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Ticket Slip
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="flex-1 bg-red-950/60 hover:bg-orange-950 text-orange-400 text-xs font-mono py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Register Another Device
                </button>
              </div>
            </div>
          )}
        </div>

        {/* DIAGNOSTIC TIMELINE / ASSISTANCE (Column 8-12) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-gray-900/35 border border-gray-800 p-6 rounded-2xl space-y-4">
            <h3 className="font-display text-white font-medium text-sm">
              Our Precise Micro-Soldering Metrics
            </h3>
            <p className="text-gray-400 text-xs leading-normal">
              Unlike default system shops, our ISO-9 lab holds industrial re-flow grids and stereo optical tooling to repair chips at microscopic scales.
            </p>

            <div className="border-t border-gray-800/60 pt-4 space-y-3 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Micro-soldering Core Spec:</span>
                <span className="text-gray-300">IPC-A-610 Class 3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Board Diagnosis rate:</span>
                <span className="text-gray-300">Inside 3 hours max</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Average Turnaround:</span>
                <span className="text-gray-300">24 - 48 Hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Board Warranty Period:</span>
                <span className="text-gray-300">90 Days Full Protection</span>
              </div>
            </div>
          </div>

          {/* Quick Troubleshooting Guide */}
          <div className="bg-gray-900/35 border border-gray-800 p-6 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-500 animate-pulse" />
              <h3 className="font-display text-white font-medium text-sm">Immediate Server Emergency?</h3>
            </div>
            <p className="text-gray-400 text-xs leading-normal">
              If you observe continuous core restarts, network looping, or catastrophic drive system alert lights, do not boot up repeatedly as this might cause flash chip degradation.
            </p>
            <div className="border-t border-gray-800/60 pt-4">
              <p className="text-[11px] font-mono text-orange-400 font-semibold mb-2 uppercase">Recommended Precautions:</p>
              <ul className="text-[11px] text-gray-500 space-y-1.5 list-disc pl-4 font-sans">
                <li>Server Stack Shutdown: Cut immediate grid voltage supply instantly</li>
                <li>Write Protection: Remove the main server SAS disk drives carefully</li>
                <li>Isolate Fiber connections: Ensure loop cables are disconnected</li>
              </ul>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
