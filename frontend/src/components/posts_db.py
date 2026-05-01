posts = []

def add_post(text: str):
    posts.append({"id": len(posts) + 1, "text": text})

def get_posts():
    return posts
