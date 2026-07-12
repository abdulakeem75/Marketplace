from Backend.database import Base
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, func, Enum
from sqlalchemy.orm import relationship
import enum


class Categories(enum.Enum):
    Electronics = 'Electronics'
    Clothing_Accessories = 'Clothing & Accessories'
    Food_Drinks = 'Food_Drinks'
    Home_Furniture = 'Home_Furniture'
    Health_Beauty = 'Health_Beauty'
    Sports_Fitness = 'Sports_Fitness'
    Vehicles_Parts = 'Vehicles_Parts'
    Books_Stationery = 'Books_Stationery'
    Services = 'Services'
    Other = 'Other'


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True)
    email = Column(String, unique=True)
    password = Column(String)
    phone = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    posts = relationship("Post", back_populates="creator")
    
class Post(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)
    description = Column(String)
    price = Column(Float)
    category = Column(Enum(Categories))
    user_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    title = Column(String)   
    image_url = Column(String, nullable=True)
    
    
    creator = relationship("User", back_populates="posts")  