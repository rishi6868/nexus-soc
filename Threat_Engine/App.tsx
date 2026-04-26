import React, { useState, useEffect, useCallback, useRef } from "react";
import Header from "./components/Header";
import ControlPanel from "./components/ControlPanel";
import SignalCharts from "./components/SignalCharts";
import StatusPanel from "./components/StatusPanel";

import { SignalPoint, LogEntry, ThreatLevel } from "./types";
import { MAX_DATA_POINTS, TICK_INTERVAL } from "./constants";

const App: React.FC = () => {

  const [isRunning, setIsRunning] = useState(false);
  const [isManualAttack, setIsManualAttack] = useState(false);
  const [isDefenseActive, setIsDefenseActive] = useState(false);

  const [signals, setSignals] = useState<SignalPoint[]>([]);
  const [fftData, setFftData] = useState<number[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [socThreatLevel, setSocThreatLevel] = useState<ThreatLevel>(ThreatLevel.STABLE);

  const timerRef = useRef<number | null>(null);
  const counterRef = useRef(0);
  const attackIntensityRef = useRef(0);
  const classificationLoggedRef = useRef(false);
  const lastLogTimeRef = useRef(0);

  // ================= LOGGING =================
  const addLog = useCallback(
    (message: string, type: LogEntry["type"] = "info", source = "SYS-CORE") => {

      const now = Date.now();
      if (now - lastLogTimeRef.current < 800) return;
      lastLogTimeRef.current = now;

      const date = new Date();
      const timeStr = date.toLocaleTimeString("en-GB", { hour12: false });
      const ms = date.getMilliseconds().toString().padStart(3, "0");

      const newLog: LogEntry = {
        id: Math.random().toString(36).substring(7),
        timestamp: `${timeStr}.${ms}`,
        message,
        type,
        source,
      };

      setLogs(prev => [newLog, ...prev].slice(0, 200));
    },
    []
  );

  // ================= FFT =================
  const computeFFT = (signal: number[]) => {
    const N = signal.length;
    const fft: number[] = [];

    for (let k = 0; k < N / 2; k++) {
      let real = 0;
      let imag = 0;

      for (let n = 0; n < N; n++) {
        const angle = (2 * Math.PI * k * n) / N;
        real += signal[n] * Math.cos(angle);
        imag -= signal[n] * Math.sin(angle);
      }

      fft.push(Math.sqrt(real * real + imag * imag));
    }

    const maxVal = Math.max(...fft) || 1;
    return fft.map(v => v / maxVal);
  };

  const classifyAttack = (fft: number[]) => {
    const maxVal = Math.max(...fft);
    const spikes = fft.filter(v => v > 0.85).length;

    if (maxVal > 0.95 && spikes <= 2)
      return "Single-Frequency Side-Channel (SPA)";
    if (spikes > 5)
      return "Multi-Band Differential Leakage (DPA-like)";
    return "Wideband Noise Injection Attack";
  };

  // ================= MAIN LOOP =================
  useEffect(() => {

    if (timerRef.current) clearInterval(timerRef.current);
    if (!isRunning) return;

    addLog("System Online. EM monitoring active.", "success");

    timerRef.current = window.setInterval(() => {

      try {

        // ======== BASELINE TRAFFIC ========
        const baseChunk: number[] = Array.from({ length: 32 }).map((_, i) => {

          const t = counterRef.current + i;

          return (
            Math.sin(t * 0.04) * 1.5 +
            Math.sin(t * 0.008) * 2 +
            (Math.random() - 0.5) * 0.3
          );
        });

        let chunk = [...baseChunk];

        // ======== ATTACK SIMULATION ========
        if (isManualAttack) {

          attackIntensityRef.current = Math.min(
            attackIntensityRef.current + 0.05,
            1
          );

          const intensity = attackIntensityRef.current;

          chunk = chunk.map(v => {
            const spike =
              Math.random() < 0.15
                ? (Math.random() * 12 + 8) * intensity
                : 0;
            return v + spike;
          });

          if (!classificationLoggedRef.current) {
            addLog("Intrusion Simulation Triggered", "warning", "SIM-ENGINE");
            classificationLoggedRef.current = true;
          }

        } else {
          // Smooth decay when attack stops
          attackIntensityRef.current *= 0.92;
          classificationLoggedRef.current = false;
        }

        // ======== DEFENSE ========
        if (isDefenseActive) {

          chunk = chunk.map((v, i, arr) => {
            if (i < 2) return v * 0.7;
            return ((arr[i] + arr[i - 1] + arr[i - 2]) / 3) * 0.6;
          });

          attackIntensityRef.current *= 0.6;

          addLog("Adaptive IPS Engaged — Leakage Suppressed", "success", "FW-MGMT");
        }

        // ======== FFT ========
        const fft = computeFFT(chunk);
        setFftData(fft);

        // ======== FIXED THREAT LOGIC ========
        let threat = attackIntensityRef.current;

        // Enforce high threat when attack active
        if (isManualAttack) {
          threat = Math.max(threat, 0.75);
        }

        // Defense reduces threat
        if (isDefenseActive) {
          threat *= 0.5;
        }

        // Clamp
        threat = Math.min(Math.max(threat, 0), 1);

        if (threat > 0.85)
          setSocThreatLevel(ThreatLevel.SEVERE);
        else if (threat > 0.65)
          setSocThreatLevel(ThreatLevel.HIGH);
        else if (threat > 0.45)
          setSocThreatLevel(ThreatLevel.ELEVATED);
        else if (threat > 0.25)
          setSocThreatLevel(ThreatLevel.GUARDED);
        else
          setSocThreatLevel(ThreatLevel.STABLE);

        // ======== CLASSIFICATION ========
        if (isManualAttack && classificationLoggedRef.current) {
          const type = classifyAttack(fft);
          addLog(`Attack Classification: ${type}`, "critical", "SOC-AI");
        }

        // ======== SCROLL GRAPH ========
        const waveformPoints: SignalPoint[] = chunk.map(value => ({
          time: counterRef.current++,
          ingress: value,
          egress: value * 0.5,
          threatLevel: threat,
        }));

        setSignals(prev =>
          [...prev, ...waveformPoints].slice(-MAX_DATA_POINTS)
        );

      } catch {
        addLog("System processing error", "error", "SOC-NW");
      }

    }, TICK_INTERVAL);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };

  }, [isRunning, isManualAttack, isDefenseActive, addLog]);

  const handleReset = () => {
    setIsRunning(false);
    setIsManualAttack(false);
    setIsDefenseActive(false);
    setSignals([]);
    setFftData([]);
    setLogs([]);
    setSocThreatLevel(ThreatLevel.STABLE);
    attackIntensityRef.current = 0;
    counterRef.current = 0;
    addLog("System reset. Buffers cleared.", "info");
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="flex flex-1 overflow-hidden">

        <ControlPanel
          isRunning={isRunning}
          isAttacking={isManualAttack}
          isDefenseActive={isDefenseActive}
          onToggleRun={() => setIsRunning(!isRunning)}
          onToggleAttack={(val) => setIsManualAttack(val)}
          onToggleDefense={() => setIsDefenseActive(!isDefenseActive)}
          onReset={handleReset}
        />

        <SignalCharts
          data={signals}
          fftData={fftData}
          isDefenseActive={isDefenseActive}
          attackNeutralized={isManualAttack && isDefenseActive}
        />

        <StatusPanel
          isAttacking={isManualAttack}
          threatLevel={socThreatLevel}
          isDefenseActive={isDefenseActive}
          logs={logs}
          aiInsight={null}
          isAnalyzing={false}
          onAnalyze={() => {}}
        />

      </main>
    </div>
  );
};

export default App;
