from fastapi import APIRouter, HTTPException
from app.services.supabase_service import fetch_history

router = APIRouter()


@router.get("/history")
def history_endpoint() -> list:
    try:
        return fetch_history()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to fetch history: {str(e)}")
