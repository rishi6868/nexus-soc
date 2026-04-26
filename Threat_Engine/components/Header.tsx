
import React, { useState, useEffect } from 'react';
import { Shield, Globe, Clock, Server } from 'lucide-react';

const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex items-center justify-between z-50 shadow-2xl">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-1.5 rounded-md">
            <Shield className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-100 flex items-center gap-2">
              NEXUS <span className="text-indigo-500">SOC</span>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 px-1.5 py-0.5 rounded font-mono">v4.8-PRO</span>
            </h1>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-4 border-l border-slate-800 pl-6">
          <button className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 uppercase tracking-widest px-2 py-1 rounded border border-indigo-500/20 bg-indigo-500/5">Command</button>
          <button className="text-[11px] font-bold text-slate-500 hover:text-slate-300 uppercase tracking-widest px-2 py-1">Assets</button>
          <button className="text-[11px] font-bold text-slate-500 hover:text-slate-300 uppercase tracking-widest px-2 py-1">Traffic</button>
          <button className="text-[11px] font-bold text-slate-500 hover:text-slate-300 uppercase tracking-widest px-2 py-1">Policy</button>
        </nav>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2 text-slate-300 font-mono text-sm font-bold">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            {time.toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' })} UTC
          </div>
          <div className="text-[10px] text-slate-500 font-mono uppercase tracking-tighter">System Global Timebase</div>
        </div>

        <div className="flex items-center gap-3 border-l border-slate-800 pl-8">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Global Status</span>
            <span className="text-xs text-emerald-500 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              NOMINAL
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
