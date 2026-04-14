from fastapi import HTTPException
from ..config import config

def validate_image(filename: str, size: int):
    ext = filename.split(".")[-1].lower()
    if ext not in config.ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail=f"Extension {ext} not allowed")
    if size > config.MAX_IMAGE_SIZE:
        raise HTTPException(status_code=400, detail="Image too large")
    return True