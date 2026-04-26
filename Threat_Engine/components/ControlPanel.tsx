
import React from 'react';
import { ShieldCheck, Zap, Activity, Radio, Lock, Terminal } from 'lucide-react';

interface ControlPanelProps {
  isRunning: boolean;
  isAttacking: boolean;
  isDefenseActive: boolean;
  onToggleRun: () => void;
  onToggleAttack: (val: boolean) => void;
  onToggleDefense: () => void;
  onReset: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  isRunning,
  isAttacking,
  isDefenseActive,
  onToggleRun,
  onToggleAttack,
  onToggleDefense,
  onReset,
}) => {
  return (
    <div className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col h-full shrink-0">
      <div className="p-4 border-b border-slate-800 flex items-center gap-2 text-slate-400 font-bold text-[11px] uppercase tracking-widest">
        <Terminal className="w-4 h-4 text-indigo-500" />
        Tactical Interface
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Core Controls */}
        <div className="space-y-2">
          <button
            onClick={onToggleRun}
            className={`w-full py-4 rounded border transition-all flex flex-col items-center justify-center gap-1 ${
              isRunning 
              ? 'bg-indigo-600/10 border-indigo-500/50 text-indigo-400 shadow-lg shadow-indigo-900/10' 
              : 'bg-slate-800 border-slate-700 text-slate-500 hover:bg-slate-750'
            }`}
          >
            <Activity className={`w-6 h-6 ${isRunning ? 'animate-pulse' : ''}`} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{isRunning ? 'SYSTEM ONLINE' : 'SYSTEM IDLE'}</span>
          </button>
        </div>

        {/* Threat Simulation */}
        <div className="space-y-3">
          <h3 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest border-l-2 border-indigo-500 pl-2">Simulation Engine</h3>
          <div className="grid grid-cols-1 gap-2">
            <button 
              onClick={() => onToggleAttack(false)}
              className={`p-3 rounded text-left border transition-all ${!isAttacking ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-100' : 'bg-slate-800/50 border-slate-800 text-slate-500'}`}
            >
              <div className="text-[10px] font-bold uppercase">Baseline Traffic</div>
              <div className="text-[9px] opacity-60">Standard network flow simulation</div>
            </button>
            <button 
              onClick={() => onToggleAttack(true)}
              className={`p-3 rounded text-left border transition-all ${isAttacking ? 'bg-red-500/10 border-red-500/30 text-red-100' : 'bg-slate-800/50 border-slate-800 text-slate-500'}`}
            >
              <div className="text-[10px] font-bold uppercase">Simulate Intrusion</div>
              <div className="text-[9px] opacity-60">Multi-vector exfiltration attack</div>
            </button>
          </div>
        </div>

        {/* Defense Protocols */}
        <div className="space-y-3">
          <h3 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest border-l-2 border-emerald-500 pl-2">Defense Layers</h3>
          <div className="space-y-2">
            <label className="flex items-center justify-between p-3 rounded bg-slate-800/30 border border-slate-800 cursor-pointer group">
              <div className="flex items-center gap-3">
                <Lock className={`w-4 h-4 ${isDefenseActive ? 'text-emerald-500' : 'text-slate-600'}`} />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-300 uppercase">Adaptive IPS</span>
                  <span className="text-[8px] text-slate-500 uppercase">Intrusion Prevention</span>
                </div>
              </div>
              <input 
                type="checkbox" 
                checked={isDefenseActive}
                onChange={onToggleDefense}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-600 ring-offset-slate-900 bg-slate-800 border-slate-700"
              />
            </label>
            
            <div className="opacity-40 grayscale pointer-events-none space-y-2">
               <div className="flex items-center justify-between p-3 rounded bg-slate-800/30 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <Radio className="w-4 h-4 text-slate-600" />
                    <span className="text-[10px] font-bold text-slate-300 uppercase">BGP Blackhole</span>
                  </div>
                  <div className="w-8 h-4 bg-slate-700 rounded-full"></div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded text-[10px] font-black uppercase tracking-widest bg-slate-800 border border-slate-700 text-slate-400 hover:bg-slate-700 transition-all"
        >
          <Zap className="w-3.5 h-3.5" /> Purge Buffers
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
