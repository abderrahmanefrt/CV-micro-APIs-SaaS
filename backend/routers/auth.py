from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import SessionLocal
from services.auth_service import create_user, pwd_context
from models.users import User

router = APIRouter()

class UserCreate(BaseModel):
   email: str
   password: str

class UserLogin(BaseModel):
   email: str
   password: str

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/api/register")
def register(user: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    existing_user = db.query(User).filter(User.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Un utilisateur avec cet email existe déjà")
        
    nouvel_utilisateur = create_user(db, user.email, user.password)
    return {"email": nouvel_utilisateur.email, "api_key": nouvel_utilisateur.api_key, "credits": nouvel_utilisateur.credits}

@router.post("/api/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == user.email).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect")
        
    if not pwd_context.verify(user.password, db_user.hashed_password):
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect")
        
    return {"email": db_user.email, "api_key": db_user.api_key, "credits": db_user.credits}
