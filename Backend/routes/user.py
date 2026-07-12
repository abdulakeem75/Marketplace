from sqlalchemy.orm import Session
from Backend.database import get_db
from Backend.models import User
from Backend.schemas import UserCreate , UserResponse , TokenResponse , UserLogin, UserUpdate
from Backend.auth import hashed_password, get_current_user
from fastapi import HTTPException
from fastapi import Depends, APIRouter
from Backend.auth import create_token, verify_password, decode_token




router = APIRouter()


@router.post("/register", response_model=UserResponse)
def register(user: UserCreate, database: Session = Depends(get_db)):
   
    hashed_pwd = hashed_password(user.password)
    existing = database.query(User).filter(
        (User.username == user.username) | (User.email == user.email)
    ).first()
    if existing:
        raise HTTPException(
         status_code=400,
         detail="Username or email already exists"
        )
    new_user = User(
        username=user.username,
        email=user.email,
        password=hashed_pwd,
        phone=user.phone
    )
    database.add(new_user)
    database.commit()
    database.refresh(new_user)
    return new_user


@router.post("/login", response_model = TokenResponse)
def login(user: UserLogin, database: Session= Depends(get_db)):
    
    db_user = database.query(User).filter(User.email == user.email).first()
    if not db_user:
        raise HTTPException(status_code = 404, detail = "invalid email ")
    
    verify_password_result = verify_password(user.password, db_user.password)
    if not verify_password_result:
        raise HTTPException(status_code = 401, detail = "invalid password ")
    
    created_token = create_token(int(db_user.id)) # type: ignore
    return {"access_token": created_token, "token_type": "bearer"}


@router.get("/me", response_model=UserResponse)
def get_me(current_user: User =Depends(get_current_user)):
    return current_user

@router.put("/update", response_model=UserResponse)
def update_user(user_update: UserUpdate, current_user: User = Depends(get_current_user), database: Session = Depends(get_db)):
    if user_update.phone:
        setattr(current_user, "phone", user_update.phone)
    if user_update.password:
        setattr(current_user, "password", hashed_password(user_update.password))
    database.commit()
    database.refresh(current_user)
    return current_user

@router.delete("/")
def delete_all_user(database :Session =Depends(get_db)):
    deleted_count = database.query(User).delete(synchronize_session=False)
    database.commit()
    return {"message": f"Deleted {deleted_count} user"}
    

@router.get("/id_user", response_model=UserResponse)
def get_user(user_id:str , database:Session = Depends(get_db)):
    user_id1 = int(user_id)
    query = database.query(User).filter(User.id == user_id1).first()
    return query