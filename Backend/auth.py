from passlib.context import CryptContext
from datetime import datetime, timedelta
import jwt
import os
from typing import Any, Optional
from sqlalchemy.orm import Session
from dotenv import load_dotenv
from Backend.database import get_db
from Backend.models import User


load_dotenv()

pwd_context = CryptContext(schemes=["bcrypt"], deprecated = "auto")

SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM") or "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))

if not all([SECRET_KEY , ALGORITHM, ACCESS_TOKEN_EXPIRE_MINUTES ]):
    raise ValueError("missing one or more  configuration values")


def hashed_password(password):
    return pwd_context.hash(password)

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)


def create_token(user_id: int):
    data: dict[str, Any] = {"user_id": user_id}
    to_encode = data.copy()
    expire = datetime.utcnow()+ timedelta(minutes = ACCESS_TOKEN_EXPIRE_MINUTES )
    to_encode["exp"] = expire
    encoded_jwt = jwt.encode(to_encode, key =SECRET_KEY, algorithm=ALGORITHM  )
    return encoded_jwt

def decode_token(token: str):
    try:
        payload = jwt.decode(token, key=SECRET_KEY, algorithms=[ALGORITHM])
        user_id: Optional[int] = payload.get("user_id")
        if user_id is None:
            raise ValueError("Invalid token")
        return user_id
    except jwt.ExpiredSignatureError:
        raise ValueError("Token has expired")
    except jwt.InvalidTokenError:
        raise ValueError("Invalid token")
    
    
    
    
    
    
from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/users/login")
        
def get_current_user(token: str = Depends(oauth2_scheme), database: Session = Depends(get_db)):
    user_id = decode_token(token)
    if user_id is None:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = database.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return user
