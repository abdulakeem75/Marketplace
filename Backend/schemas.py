from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional
from Backend.models import Categories
import datetime



class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    phone: str
    
class UserLogin(BaseModel):
   email: EmailStr
   password:str
    
    
class UserResponse(BaseModel):
    username: str
    email: EmailStr
    phone: str
    id: int
    model_config = ConfigDict(from_attributes=True)
    
    
class UserUpdate(BaseModel):
    phone: Optional[str] = None
    password: Optional[str] = None
    
class PostCreate(BaseModel):
    title: str
    description: str
    price: float
    category: Categories
   
    
    
class PostResponse(BaseModel):
    title: str
    description: str
    price: float
    category: Categories
    id: int
    created_at: datetime.datetime
    image_url: Optional[str] = None
    creator: 'UserResponse'
    model_config = ConfigDict(from_attributes=True)
    
class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
