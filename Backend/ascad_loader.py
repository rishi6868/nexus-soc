import h5py
import numpy as np
import random
import os

DATA_PATH = os.path.join("data", "ASCAD.h5")


class ASCADLoader:
    def __init__(self):
        print("Loading ASCAD dataset...")

        # ✅ Check file exists
        if not os.path.exists(DATA_PATH):
            raise FileNotFoundError(f"ASCAD file not found at: {DATA_PATH}")

        self.file = h5py.File(DATA_PATH, "r")

        # ✅ Debug available groups
        print("Available groups:", list(self.file.keys()))

        # ✅ Flexible dataset loading
        if "Profiling_traces" in self.file:
            self.traces = self.file["Profiling_traces"]["traces"]

        elif "Attack_traces" in self.file:
            self.traces = self.file["Attack_traces"]["traces"]

        elif "traces" in self.file:
            self.traces = self.file["traces"]

        else:
            raise ValueError("No valid trace dataset found in H5 file")

        print("ASCAD Loaded. Total traces:", len(self.traces))

    # ----------------------------------------
    # Total traces count
    # ----------------------------------------
    def total_traces(self):
        return len(self.traces)

    # ----------------------------------------
    # Get trace by ID
    # ----------------------------------------
    def get_trace(self, trace_id: int):
        trace_id = trace_id % len(self.traces)
        trace = self.traces[trace_id]

        trace = np.array(trace[:2000]).astype(np.float32)

        # ✅ Safe normalization
        std = np.std(trace)
        if std < 1e-6:
            std = 1e-6

        trace = (trace - np.mean(trace)) / std

        return trace.tolist()

    # ----------------------------------------
    # Random trace
    # ----------------------------------------
    def get_random_trace(self):
        idx = random.randint(0, len(self.traces) - 1)
        return self.get_trace(idx)

    # ----------------------------------------
    # Compute SOC metrics
    # ----------------------------------------
    def compute_soc_metrics(self, trace):

        trace = np.array(trace)

        mean_val = float(np.mean(trace))
        max_val = float(np.max(trace))
        variance = float(np.var(trace))

        # ✅ FFT peak detection
        fft_vals = np.abs(np.fft.rfft(trace))
        fft_peak = float(np.max(fft_vals))

        # ✅ Better scaling (prevents always SEVERE)
        variance_score = min(variance / 3.0, 1.0)
        spectral_score = min(fft_peak / 800.0, 1.0)

        threat = min(1.0, 0.6 * variance_score + 0.4 * spectral_score)

        return {
            "ingress": round(mean_val * 100, 3),
            "egress": round(max_val * 100, 3),
            "variance": round(variance, 5),
            "fft_peak": round(fft_peak, 3),
            "threatLevel": round(threat, 3)
        }
