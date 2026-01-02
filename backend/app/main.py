from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from jose import jwt
from dotenv import load_dotenv
from app.database import SessionLocal, engine, Base
from app.models import  User
from app.security import hash_password, verify_password, create_token, SECRET_KEY
from app.schema import SignupRequest, LoginRequest, TokenResponse
from app.routes.interview import router as interview_router
from app.routes.auth import router as auth_router
from app.schema import SignupRequest, LoginRequest, TokenResponse
from app.utils import validate_password

load_dotenv()
Base.metadata.create_all(bind=engine)
print("📦 TABLES SEEN BY SQLALCHEMY:", Base.metadata.tables.keys())


app = FastAPI()
app.include_router(auth_router)
app.include_router(interview_router)


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/login")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ---------- AUTH ROUTES ----------






@app.post("/login", response_model=TokenResponse)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()

    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token(user.id)
    return {"access_token": token}


# ---------- PROTECTED ROUTE ----------


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = int(payload["sub"])
    except:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = db.query(User).get(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return user
