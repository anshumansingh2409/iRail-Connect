# backend/main.py
from fastapi import FastAPI, HTTPException
import requests
import os
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware

# Load environment variables
load_dotenv()

app = FastAPI(title="Indian Railways Live Tracker API 🚆")

# Allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # in production use ["http://localhost:3000", "yourdomain.com"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# RailRadar API details
RAILRADAR_API_KEY = os.getenv("RAILRADAR_API_KEY", "rr_live_Va_JHaJGxWAWlU8MYTTCRxb_Z5P_ULFM")
BASE_URL = "https://railradar.in/api/v1/trains/live-map"


@app.get("/")
def home():
    return {"message": "Railway Backend Running 🚆"}


@app.get("/api/trains/live")
def get_live_trains():
    """
    Fetch live train data from RailRadar API and return it to frontend.
    """
    try:
        headers = {"X-API-Key": RAILRADAR_API_KEY}
        response = requests.get(BASE_URL, headers=headers, timeout=15)

        if response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail="RailRadar API error")

        return response.json()

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
