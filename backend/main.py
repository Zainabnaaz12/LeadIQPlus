from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import logging
import sys
sys.path.append('..')

from backend.database import engine
from backend import models
from backend.routers import leads, score, chat, pdf
from backend.generate import router as generate_router

# Create database tables if not exist (for dev)
models.Base.metadata.create_all(bind=engine)

# Logging
logging.basicConfig(level=logging.INFO)

app = FastAPI(title="Lead Generation SaaS Backend", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:5178", "http://localhost:5179", "http://localhost:5180"],  # Adjust for frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(leads.router, prefix="/api")
app.include_router(score.router, prefix="/api")
app.include_router(chat.router, prefix="/api")
app.include_router(pdf.router, prefix="/api")
app.include_router(generate_router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Lead Generation API"}

@app.get("/welcome")
def welcome(request: Request):
    logging.info(f"Request received: {request.method} {request.url.path}")
    return {"message": "Welcome to the Flask API Service!"}
