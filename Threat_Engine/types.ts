// ---------------- SIGNAL DATA ----------------
export interface SignalPoint {
  time: number;
  ingress: number;      // waveform value
  egress: number;       // optional secondary metric
  threatLevel: number;  // 0 → 1 score
}

// ---------------- FFT DATA ----------------
export interface FFTPoint {
  frequency: number;
  magnitude: number;    // normalized 0 → 1
}

// ---------------- LOG SYSTEM ----------------
export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success' | 'critical';
  source: string;
}

// ---------------- THREAT STATES ----------------
export enum ThreatLevel {
  STABLE = 'STABLE',
  GUARDED = 'GUARDED',
  ELEVATED = 'ELEVATED',
  HIGH = 'HIGH',
  SEVERE = 'SEVERE'
}

// ---------------- SOC NODE STATUS ----------------
export interface NodeStatus {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'compromised';
  load: number;          // 0 → 100%
}

// ---------------- ASCAD API RESPONSE ----------------
export interface ASCADResponse {
  trace: number[];
  soc: {
    ingress: number;
    egress: number;
    threatLevel: number;
  };
}
