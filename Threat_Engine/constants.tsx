// ================= SYSTEM THRESHOLDS =================

// Used for UI threshold reference line (optional visual)
export const THREAT_THRESHOLD = 0.65;

// ================= STREAM CONFIG =================

// Smooth scrolling buffer size
export const MAX_DATA_POINTS = 240;

// Streaming speed (lower = smoother)
export const TICK_INTERVAL = 120;

// Points generated per tick (must match App.tsx STREAM_POINTS)
export const STREAM_POINTS = 6;


// ================= GLOBAL NODE MAP =================

export const NODES = [
  { id: "US-EAST-1", name: "Northern Virginia" },
  { id: "EU-WEST-1", name: "Dublin, IE" },
  { id: "AP-SE-1", name: "Singapore" },
  { id: "SA-EAST-1", name: "São Paulo" }
];
