from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User
from app.security import verify_password, hash_password
from app.schema import SignupRequest, LoginRequest , TokenResponse
from app.jwt import create_access_token
from app.utils import validate_password


router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/login",response_model=TokenResponse)
def login(
    data: LoginRequest,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.email == data.email).first()

    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if not verify_password(data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token({
        "sub": user.email,
        "user_id": user.id
    })

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "email": user.email
    }



@router.post("/signup")
def signup(data: SignupRequest, db: Session = Depends(get_db)):

    # 🔐 THIS WAS MISSING
    validate_password(data.password)

    if db.query(User).filter(User.email == data.email).first():
        raise HTTPException(status_code=400, detail="User already exists")

    user = User(
        email=data.email,
        hashed_password=hash_password(data.password)
    )

    db.add(user)
    db.commit()

    return {"message": "Signup successful"}





   
