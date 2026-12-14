from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

app = FastAPI(title="LingoLeap API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

@app.get("/")
def root():
    return {"app": "LingoLeap", "status": "running"}

@app.get("/api/health")
def health():
    return {"ok": True, "timestamp": datetime.utcnow().isoformat()}

@app.get("/api/courses")
def courses():
    return {"languages": ["Spanish", "French", "German", "Japanese", "Korean", "Italian", "Portuguese", "Hindi", "Chinese", "Arabic", "Dutch", "Turkish", "Greek", "Swedish", "Polish", "Indonesian", "Thai", "Russian"]}
