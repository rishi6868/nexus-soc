import numpy as np
from scipy.fft import fft

def extract_features(traces):
    fft_vals = abs(fft(traces, axis=1))
    energy = (traces ** 2).mean(axis=1)

    return {
        "fft_peak": fft_vals.max(axis=1).tolist(),
        "energy": energy.tolist()
    }
