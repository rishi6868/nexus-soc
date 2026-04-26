
import React from 'react';
import { ShieldAlert, Zap, Lock, List, BrainCircuit, Terminal, Activity } from 'lucide-react';
import { LogEntry, ThreatLevel } from '../types';

interface StatusPanelProps {
  isAttacking: boolean;
  threatLevel: ThreatLevel;
  isDefenseActive: boolean;
  logs: LogEntry[];
  aiInsight: string | null;
  isAnalyzing: boolean;
  onAnalyze: () => void;
}

const StatusPanel: React.FC<StatusPanelProps> = ({ 
  isAttacking, 
  threatLevel, 
  isDefenseActive, 
  logs,
  aiInsight,
  isAnalyzing,
  onAnalyze
}) => {
  const getThreatColor = (level: ThreatLevel) => {
    switch(level) {
      case ThreatLevel.STABLE: return 'bg-emerald-600';
      case ThreatLevel.GUARDED: return 'bg-blue-600';
      case ThreatLevel.ELEVATED: return 'bg-amber-500';
      case ThreatLevel.HIGH: return 'bg-orange-600';
      case ThreatLevel.SEVERE: return 'bg-red-700';
      default: return 'bg-slate-600';
    }
  };

  return (
    <div className="w-80 bg-slate-900 border-l border-slate-800 flex flex-col h-full overflow-hidden shrink-0">
      {/* Global Status Indicators */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 space-y-3">
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
           <Activity className="w-3.5 h-3.5" />
           Incident Status
        </div>
        
        <div className={`p-3 rounded-lg flex items-center justify-between border transition-all duration-500 ${isAttacking ? 'bg-red-500/10 border-red-500/30' : 'bg-slate-800/50 border-slate-800'}`}>
           <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-500 uppercase">Detection Status</span>
              <span className={`text-sm font-black uppercase ${isAttacking ? 'text-red-500' : 'text-slate-400'}`}>
                 {isAttacking ? 'Breach Detected' : 'No Anomalies'}
              </span>
           </div>
           {isAttacking && <ShieldAlert className="w-5 h-5 text-red-500 animate-bounce" />}
        </div>

        <div className={`p-3 rounded-lg flex items-center justify-between border transition-all duration-500 ${getThreatColor(threatLevel).replace('bg-', 'bg-')}/10 border-${getThreatColor(threatLevel).replace('bg-', '')}/30`}>
           <div className="flex flex-col">
              <span className="text-[9px] font-bold text-slate-500 uppercase">Threat Level</span>
              <span className={`text-sm font-black uppercase ${threatLevel === ThreatLevel.SEVERE ? 'text-red-500' : 'text-slate-200'}`}>
                 {threatLevel}
              </span>
           </div>
           <Zap className={`w-5 h-5 ${threatLevel === ThreatLevel.SEVERE ? 'text-red-500' : 'text-slate-500'}`} />
        </div>
      </div>

      {/* AI Analyst Briefing */}
      <div className="p-4 border-b border-slate-800">
        <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-lg p-3 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-2 text-indigo-400 text-[10px] font-bold uppercase tracking-widest">
              <BrainCircuit className="w-3.5 h-3.5" />
              Intelligence Brief
            </div>
            <button 
              onClick={onAnalyze}
              disabled={isAnalyzing}
              className="text-[9px] bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white px-2 py-0.5 rounded font-bold uppercase transition-colors"
            >
              {isAnalyzing ? 'Syncing...' : 'Sync'}
            </button>
          </div>
          <div className="text-[10px] text-slate-300 leading-relaxed relative z-10 min-h-[40px]">
            {aiInsight || "System standby. Deploy monitors to begin automated threat analysis."}
          </div>
          <BrainCircuit className="absolute -right-4 -bottom-4 w-16 h-16 text-indigo-500/5 rotate-12" />
        </div>
      </div>

      {/* Live Event Feed */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between bg-slate-900/80 sticky top-0 z-10 backdrop-blur-md">
           <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
              <Terminal className="w-3.5 h-3.5" />
              Event Stream
           </div>
           <span className="text-[9px] text-slate-600 font-mono">ID: {Math.floor(Math.random() * 9999)}</span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 font-mono">
          {logs.map((log) => (
            <div key={log.id} className="group border-l border-slate-800 pl-3 py-0.5 relative">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[9px] text-slate-600">[{log.timestamp}]</span>
                <span className={`text-[8px] font-bold px-1 rounded ${
                   log.type === 'critical' || log.type === 'error' ? 'bg-red-500/20 text-red-400' :
                   log.type === 'warning' ? 'bg-amber-500/20 text-amber-400' :
                   log.type === 'success' ? 'bg-emerald-500/20 text-emerald-400' :
                   'bg-slate-800 text-slate-500'
                }`}>
                   {log.source}
                </span>
              </div>
              <div className={`text-[10px] leading-tight ${
                 log.type === 'critical' || log.type === 'error' ? 'text-red-400' :
                 log.type === 'warning' ? 'text-amber-400' :
                 log.type === 'success' ? 'text-emerald-400' :
                 'text-slate-400'
              }`}>
                {log.message}
              </div>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="text-center py-20 text-[10px] text-slate-700 uppercase tracking-widest">
               Standby for feed...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatusPanel;
