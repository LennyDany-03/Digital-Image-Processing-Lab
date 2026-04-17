from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

load_dotenv()

from app.routers import process, histogram, history

app = FastAPI(title="DIP Lab API")

allowed_origins = os.getenv("ALLOWED_ORIGINS", "https://digital-image-processing-lab-nrew.vercel.app").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(process.router)
app.include_router(histogram.router)
app.include_router(history.router)


@app.get("/")
def health_check():
    return {"status": "ok", "message": "DIP Lab API is running"}
