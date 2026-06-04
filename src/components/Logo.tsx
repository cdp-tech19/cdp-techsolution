import React from 'react';
import logoImg from '../assets/images/cdp_premium_logo_1780564567613.png';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'svg' | 'image' | 'hybrid';
  lightBg?: boolean;
}

export default function Logo({ 
  className = '', 
  showText = true, 
  size = 'md', 
  variant = 'hybrid',
  lightBg = false
}: LogoProps) {
  
  // Size-specific dimensions
  const dimensions = {
    xs: { icon: 'w-6 h-6', textTitle: 'text-[11px]', textSub: 'text-[7px]' },
    sm: { icon: 'w-8 h-8', textTitle: 'text-xs', textSub: 'text-[8px]' },
    md: { icon: 'w-10 h-10', textTitle: 'text-sm', textSub: 'text-[9px]' },
    lg: { icon: 'w-16 h-16', textTitle: 'text-lg', textSub: 'text-xs' },
    xl: { icon: 'w-32 h-32', textTitle: 'text-2xl', textSub: 'text-sm' }
  };

  const activeDim = dimensions[size];

  // SVG representation: Re-creating the exact uploaded shield logo crest with blue-to-orange gradient, interlocked CD letters, top server stack, and bottom wifi.
  const renderSVGLogo = () => (
    <div className={`relative ${activeDim.icon} flex-none group-hover:scale-105 transition-all duration-300 ease-out`}>
      {/* Premium subtle glowing aura combining deep brand blue and bright high-tech orange */}
      <span className="absolute inset-0 rounded-xl bg-gradient-to-tr from-cyan-600/10 to-orange-500/10 blur-md group-hover:from-cyan-500/20 group-hover:to-orange-500/20 transition-all duration-500" />
      
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Exact Brand Color Blend: Slate Corporate/Deep Blue flowing to Vibrant Orange */}
          <linearGradient id="crestGradient" x1="10%" y1="90%" x2="90%" y2="10%">
            <stop offset="0%" stopColor="#1e3a8a" /> {/* Deep Royal Blue */}
            <stop offset="45%" stopColor="#0284c7" /> {/* Cyber Cyan/Blue */}
            <stop offset="100%" stopColor="#f97316" /> {/* Vivid Orange */}
          </linearGradient>

          <linearGradient id="innerNetGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0891b2" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Outer Elegant Shield Outline exactly matching the uploaded drawing */}
        <path 
          d="M 50,6 C 68,1 86,11 88,25 C 91,52 76,77 50,92 C 24,77 9,52 12,25 C 14,11 32,1 50,6 Z" 
          stroke="url(#crestGradient)" 
          strokeWidth="4.5" 
          strokeLinecap="round"
          strokeLinejoin="round"
          className="drop-shadow-[0_0_6px_rgba(249,115,22,0.15)]"
        />

        {/* Inner concentric technical shield wireframe */}
        <path 
          d="M 50,13 C 64,9 77,17 79,28 C 81,47 69,67 50,81 C 31,67 19,47 21,28 C 23,17 36,9 50,13 Z" 
          stroke="url(#innerNetGradient)" 
          strokeWidth="1" 
          strokeDasharray="2 3"
        />

        {/* Top Server Cabinet Rack (3 units stacked with center vertical connection) */}
        <g stroke="url(#crestGradient)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Top segment */}
          <rect x="44" y="16" width="12" height="2.2" rx="0.4" fill="#0f172a" />
          <line x1="47" y1="17.1" x2="49" y2="17.1" stroke="#10b981" strokeWidth="1" />
          
          {/* Middle segment */}
          <rect x="44" y="20.5" width="12" height="2.2" rx="0.4" fill="#0f172a" />
          <line x1="47" y1="21.6" x2="49" y2="21.6" stroke="#f97316" strokeWidth="1" />

          {/* Connection Line dropping down to CD junction */}
          <line x1="50" y1="22.7" x2="50" y2="28" strokeWidth="1.5" />
          <circle cx="50" cy="28" r="1.5" fill="#f97316" stroke="none" />
        </g>

        {/* Intersecting Custom CD Logo letters centered beautifully - exactly like the uploaded image */}
        {/* Curved Custom 'C' letter */}
        <path 
          d="M 46,39 C 33,39 33,59 46,59" 
          stroke="url(#crestGradient)" 
          strokeWidth="4.5" 
          strokeLinecap="round" 
        />
        {/* Custom 'D' letter that loops with inner link */}
        <path 
          d="M 54,39 V 59 C 67,59 67,39 54,39 Z" 
          stroke="#075985" 
          strokeWidth="4.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        {/* Center link connecting C and D into a single flow */}
        <path 
          d="M 43,49 C 48,49 52,49 57,49" 
          stroke="url(#crestGradient)" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
        />

        {/* Bottom high-tech network nodes following inner shield curves */}
        <g>
          {/* Line connecting nodes */}
          <path d="M 21,28 L 32,48 L 50,81 L 68,48 L 79,28" stroke="url(#innerNetGradient)" strokeWidth="0.8" />
          
          {/* Left top node */}
          <circle cx="21" cy="28" r="2.5" fill="#0284c7" />
          
          {/* Top-right prominent orange node matching uploaded identity */}
          <circle cx="79" cy="28" r="3.2" fill="#f97316" stroke="#fff" strokeWidth="0.8" className="animate-pulse" />
          
          {/* Lower left node */}
          <circle cx="32" cy="48" r="2.5" fill="#0284c7" />

          {/* Lower right orange/blue hybrid node */}
          <circle cx="68" cy="48" r="2.5" fill="#f97316" />

          {/* Bottom center apex terminal node */}
          <circle cx="50" cy="81" r="3.2" fill="#0284c7" />
        </g>

        {/* Bottom Wireless/Wi-Fi Icon precisely placed inside shield point */}
        <g stroke="url(#crestGradient)" strokeWidth="1.5" strokeLinecap="round">
          {/* Wifi waves nesting under the letters */}
          <path d="M 44,67 A 8,8 0 0,1 56,67" />
          <path d="M 46.5,71.5 A 4,4 0 0,1 53.5,71.5" />
          <circle cx="50" cy="76" r="1.2" fill="#f97316" stroke="none" />
        </g>
      </svg>
    </div>
  );

  // High Resolution Rendered Corporate Logo Asset
  const renderImageLogo = () => (
    <div className={`relative ${activeDim.icon} flex-none rounded-xl overflow-hidden shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/20 group-hover:scale-105 group-hover:ring-cyan-500/50 transition-all duration-300`}>
      <img 
        src={logoImg} 
        alt="CDP Brand Emblem" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
  );

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      
      {/* Corporate Identity Text Frame */}
      {showText && (
        <div className="flex flex-col text-left">
          <span className={`font-display font-extrabold tracking-widest ${activeDim.textTitle} transition-all duration-300`}>
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${lightBg ? 'from-blue-700 to-sky-800' : 'from-sky-400 to-sky-300'}`}>
              CDP
            </span>
            <span className="mx-1 my-0 inline-block bg-gradient-to-r from-sky-400 to-orange-500 w-[1px] h-3.5 opacity-25" />
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${lightBg ? 'from-orange-600 to-amber-700' : 'from-orange-500 to-amber-400'}`}>
              TECHSOLUTION
            </span>
          </span>
          <span className={`font-mono font-medium tracking-widest ${activeDim.textSub} ${lightBg ? 'text-slate-600' : 'text-slate-400'} opacity-90 transition-all`}>
            ENTERPRISE SYSTEM ARCHITECTS
          </span>
        </div>
      )}

    </div>
  );
}
