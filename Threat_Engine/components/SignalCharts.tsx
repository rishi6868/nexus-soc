import React, { useMemo } from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  ReferenceLine
} from 'recharts';

import { SignalPoint } from '../types';
import {
  Activity,
  ShieldAlert,
  ShieldCheck,
  Cpu,
  Globe,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';

interface SignalChartsProps {
  data: SignalPoint[];
  fftData: number[];
  isDefenseActive: boolean;
  attackNeutralized: boolean;
}

const LEAKAGE_THRESHOLD = 0.7;

const SignalCharts: React.FC<SignalChartsProps> = ({
  data,
  fftData,
  isDefenseActive,
  attackNeutralized
}) => {

  const currentMetric = data[data.length - 1] || {
    ingress: 0,
    egress: 0,
    threatLevel: 0
  };

  // ================= DYNAMIC Y SCALING =================
  const maxIngress = Math.max(
    ...data.map(d => Math.abs(d.ingress)),
    1
  );

  const yDomain = [-maxIngress * 1.2, maxIngress * 1.2];

  // ================= OPTIMIZED ENTROPY =================
  const entropy = useMemo(() => {
    if (!fftData.length) return 0;

    const sum = fftData.reduce((a, b) => a + b, 0) || 1;

    return -fftData.reduce((acc, v) => {
      const p = v / sum;
      return p > 0 ? acc + p * Math.log2(p) : acc;
    }, 0);
  }, [fftData]);

  // Prepare FFT data for chart
  const fftChartData = useMemo(() => {
    return fftData.map((v, i) => ({
      index: i,
      value: v
    }));
  }, [fftData]);

  return (
    <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-slate-950 flex flex-col">

      {/* ================= TOP METRICS ================= */}
      <div className="grid grid-cols-4 gap-4">

        <MetricCard
          title="Ingress Flow"
          value={(currentMetric.ingress * 1024).toFixed(0)}
          unit="MBPS"
          color="text-indigo-400"
          icon={<ArrowDownLeft className="absolute -right-2 -bottom-2 w-12 h-12 text-indigo-500/10" />}
        />

        <MetricCard
          title="Egress Flow"
          value={(currentMetric.egress * 1024).toFixed(0)}
          unit="MBPS"
          color="text-emerald-400"
          icon={<ArrowUpRight className="absolute -right-2 -bottom-2 w-12 h-12 text-emerald-500/10" />}
        />

        <MetricCard
          title="Leakage Index"
          value={(currentMetric.threatLevel * 100).toFixed(1)}
          unit="%"
          color={
            currentMetric.threatLevel > LEAKAGE_THRESHOLD
              ? "text-red-500"
              : "text-slate-300"
          }
          icon={<ShieldAlert className="absolute -right-2 -bottom-2 w-12 h-12 text-red-500/10" />}
        />

        <MetricCard
          title="DLP Integrity"
          value={isDefenseActive ? "100" : "64"}
          unit="%"
          color="text-slate-100"
          icon={<Cpu className="absolute -right-2 -bottom-2 w-12 h-12 text-slate-500/10" />}
        />

      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="grid grid-cols-3 gap-4 flex-1 min-h-[420px]">

        {/* ================= LIVE WAVEFORM ================= */}
        <div className="col-span-2 bg-slate-900/50 border border-slate-800 rounded-lg p-4 flex flex-col">

          <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-[0.2em] border-b border-slate-800 pb-3 mb-4">
            <Globe className="w-4 h-4" />
            Global Traffic Matrix
          </div>

          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorIngress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="1 10" stroke="#1e293b" />
                <XAxis dataKey="time" hide />
                <YAxis domain={yDomain} hide />

                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #1e293b',
                    fontSize: '10px',
                    color: '#fff'
                  }}
                />

                {/* Leakage Threshold */}
                <ReferenceLine
                  y={LEAKAGE_THRESHOLD * maxIngress}
                  stroke="#ef4444"
                  strokeDasharray="4 4"
                />

                <Area
                  type="monotone"
                  dataKey="ingress"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorIngress)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ================= FFT HEATMAP ================= */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 flex flex-col">

          <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-[0.2em] border-b border-slate-800 pb-3 mb-4">
            <Activity className="w-4 h-4" />
            Spectral FFT Heatmap
          </div>

          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fftChartData}>
                <Bar dataKey="value" isAnimationActive={false}>
                  {fftChartData.map((entry, index) => {

                    let color = "#4f46e5";

                    if (entry.value > 0.9) color = "#ef4444";
                    else if (entry.value > 0.75) color = "#f97316";
                    else if (entry.value > 0.6) color = "#eab308";

                    return (
                      <Cell
                        key={`cell-${index}`}
                        fill={color}
                        opacity={0.9}
                      />
                    );
                  })}
                </Bar>
                <XAxis hide />
                <YAxis hide domain={[0, 1]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[10px] text-slate-500 font-mono text-center uppercase tracking-widest border-t border-slate-800 pt-2 mt-3">
            Spectral Entropy: {entropy.toFixed(4)}
          </div>
        </div>
      </div>

      {/* ================= MITIGATION ALERT ================= */}
      {attackNeutralized && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-6 py-3 rounded-lg flex items-center justify-between text-xs font-bold animate-pulse">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            THREAT MITIGATION ACTIVE — LEAKAGE SUPPRESSED
          </div>
          <div className="font-mono opacity-60">ID: SEC-INT-9922</div>
        </div>
      )}

    </div>
  );
};

// ================= METRIC CARD =================
const MetricCard = ({
  title,
  value,
  unit,
  color,
  icon
}: any) => (
  <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg flex flex-col gap-1 relative overflow-hidden">
    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
      {title}
    </div>
    <div className={`text-2xl font-black font-mono ${color}`}>
      {value} <span className="text-xs">{unit}</span>
    </div>
    {icon}
  </div>
);

export default SignalCharts;

