from fastapi import FastAPI
from Backend.database import create_db
from Backend.routes.user import router as user_router
from Backend.routes.post import router as post_router
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os




app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)

create_db()

app.include_router(user_router , prefix="/users", tags=["users"])
app.include_router(post_router, prefix="/posts", tags=["posts"])

os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")




