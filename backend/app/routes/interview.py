from fastapi import APIRouter, Depends
from app.dependencies.auth import get_current_user



router = APIRouter(prefix="/interview", tags=["Interview"])

@router.get("/start")
def start_interview(user_id: str = Depends(get_current_user)):
    return {
        "message": "Interview started",
        "user_id": user_id
    }
