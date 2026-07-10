from sqlalchemy.orm import Session
from Backend.database import get_db
from Backend.models import User, Post
from Backend.routes.user import get_current_user
from fastapi import Depends, APIRouter
from Backend.schemas import PostCreate,PostResponse
from Backend.auth import get_current_user
from typing import Optional 



router = APIRouter()

@router.post('/', response_model= PostResponse)
def create_post(post_info: PostCreate, current_user: User = Depends(get_current_user) ,database : Session = Depends(get_db)):
    
    
    current_user_id = current_user.id
    
    new_post = Post(
        title = post_info.title,
        description = post_info.description,
        price = post_info.price,
        category = post_info.category,
        user_id = current_user_id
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
        return query.order_by(Post.created_at.desc()).all
    if category:
        query = query.filter(Post.category == category)
        return query.order_by(Post.created_at.desc()).all
    return query.order_by(Post.created_at.desc()).all()
    
@router.get('/mine', response_model=list[PostResponse])
def get_current_user_post (current_user: User = Depends(get_current_user), database: Session = Depends(get_db)):
    return database.query(Post).filter(Post.user_id == current_user.id).all()

@router.delete('/')
def delete_post(current_user:User = Depends(get_current_user), database:Session =Depends(get_db)):
    post_to_delete = database.query(Post).filter(Post.user_id == current_user.id).first()
    if post_to_delete:
        database.delete(post_to_delete)
        database.commit()
        return {"message": "Post deleted successfully"}
    else:
        return {"message": "No post found for the current user"}



    
@router.delete('/delete_all')
def delete_all_post( database:Session =Depends(get_db)):
    # Use the query `.delete()` method to remove all Post rows efficiently
    deleted_count = database.query(Post).delete(synchronize_session=False)
    database.commit()
    return {"message": f"Deleted {deleted_count} posts"}
    