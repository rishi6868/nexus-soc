let traceIndex = 0;

const API_BASE = "http://127.0.0.1:8000";
const MAX_TRACES = 50000;

export async function fetchASCADTrace() {
  try {

    if (traceIndex >= MAX_TRACES) {
      traceIndex = 0;
    }

    const response = await fetch(
      `${API_BASE}/ascad/${traceIndex}`
    );

    if (!response.ok) {
      console.error("Backend returned:", response.status);
      throw new Error(`Backend error ${response.status}`);
    }

    const data = await response.json();

    // Validate response
    if (!data || !Array.isArray(data.trace)) {
      throw new Error("Invalid backend response format");
    }

    traceIndex++;

    return data;

  } catch (error) {

    console.error("ASCAD backend connection error:", error);

    // SAFE fallback matching backend format
    return {
      trace_id: -1,
      trace_length: 32,
      trace: new Array(32).fill(0),
      soc_metrics: {
        ingress: 0,
        egress: 0,
        threatLevel: 0
      }
    };
  }
}
