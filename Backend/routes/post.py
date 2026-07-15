from sqlalchemy.orm import Session
from Backend.database import get_db
from Backend.models import User, Post
from Backend.routes.user import get_current_user
from fastapi import Depends, APIRouter, UploadFile, File, Form
from Backend.schemas import PostCreate,PostResponse
from Backend.auth import get_current_user
from typing import Optional 
import shutil
import uuid



router = APIRouter()

@router.post("/", response_model=PostResponse)
async def create_post(
    title: str = Form(...),
    description: str = Form(...),
    price: float = Form(...),
    category: str = Form(...),
    image: UploadFile = File(None),
    current_user: User = Depends(get_current_user),
    database: Session = Depends(get_db)
):
    image_url = None
    if image and image.filename:
        ext = image.filename.split(".")[-1]
        filename = f"{uuid.uuid4()}.{ext}"
        path = f"uploads/{filename}"
        with open(path, "wb") as f:
            shutil.copyfileobj(image.file, f)
        image_url = f"https://marketplace-1-irqt.onrender.com/uploads/{filename}"
    
    
    current_user_id = current_user.id
    
    new_post = Post(
        title = title,
        description = description,
        price = price,
        category = category,
        user_id = current_user_id,
        image_url = image_url
)
    database.add(new_post)
    database.commit()
    database.refresh(new_post)
    return new_post


@router.get('/', response_model = list[PostResponse] )

def get_posts(q: Optional[str] = None, category: Optional[str] = None, database: Session = Depends(get_db)):
    query = database.query(Post)
    if q:
        query = query.filter(Post.title.contains(q)| Post.description.contains(q))
        post = query.order_by(Post.created_at.desc()).all()
        return post
    if category:
        query = query.filter(Post.category == category)
        post =  query.order_by(Post.created_at.desc()).all()
        return post
    return query.order_by(Post.created_at.desc()).all()
    
@router.get('/mine', response_model=list[PostResponse])
def get_current_user_post (current_user: User = Depends(get_current_user), database: Session = Depends(get_db)):
    query = database.query(Post).filter(Post.user_id == current_user.id)
    return query.order_by(Post.created_at.desc()).all()


@router.get('/user_post', response_model=list[PostResponse])
def get_user_post (user_id : str , database: Session = Depends(get_db)):
    user_id1 = int(user_id)
    query = database.query(Post).filter(Post.user_id == user_id1)
    return query.order_by(Post.created_at.desc()).all()

@router.delete("/")
def delete_all_posts(database :Session =Depends(get_db)):
    deleted_count = database.query(Post).delete(synchronize_session=False)
    database.commit()
    return {"message": f"Deleted {deleted_count} post"}
    