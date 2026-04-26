from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from ascad_loader import ASCADLoader

app = FastAPI(title="ASCAD SOC Backend")

# =========================
# Load ASCAD Dataset Once
# =========================
try:
    loader = ASCADLoader()
    print("ASCAD dataset loaded successfully")
except Exception as e:
    print("ERROR loading dataset:", e)
    loader = None


# =========================
# CORS Configuration
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# Root Endpoint
# =========================
@app.get("/")
def root():
    if loader:
        return {
            "status": "ASCAD Backend Running",
            "total_traces": loader.total_traces()
        }
    return {"status": "Dataset not loaded"}


# =========================
# Health Endpoint
# =========================
@app.get("/health")
def health_check():
    return {"status": "OK"}


# =========================
# Get ASCAD Trace
# =========================
@app.get("/ascad/{trace_id}")
def read_trace(trace_id: int):

    if loader is None:
        raise HTTPException(status_code=500, detail="Dataset not loaded")

    total = loader.total_traces()

    if trace_id < 0 or trace_id >= total:
        raise HTTPException(
            status_code=404,
            detail=f"Trace ID must be between 0 and {total - 1}"
        )

    try:
        trace = loader.get_trace(trace_id)
        soc_metrics = loader.compute_soc_metrics(trace)

        # 🔥 VERY IMPORTANT FIX
        if hasattr(trace, "tolist"):
            trace = trace.tolist()

        return {
            "trace_id": trace_id,
            "trace_length": len(trace),
            "trace": trace,
            "soc_metrics": soc_metrics
        }

    except Exception as e:
        print("ASCAD ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))
