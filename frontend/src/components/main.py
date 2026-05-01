from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from posts_db import add_post, get_posts

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"]
)

class Post(BaseModel):
    text: str

@app.get("/posts")
def read_posts():
    return get_posts()

@app.post("/posts")
def create_post(post: Post):
    add_post(post.text)
    return {"message": "Post added successfully"}
