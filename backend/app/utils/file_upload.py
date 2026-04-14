import os
import shutil
from fastapi import UploadFile
import uuid
from ..config import config

async def save_upload_file(upload_file: UploadFile, destination_dir: str) -> str:
    # Create directory if not exists
    os.makedirs(destination_dir, exist_ok=True)
    # Generate unique filename
    ext = os.path.splitext(upload_file.filename)[1]
    unique_name = f"{uuid.uuid4().hex}{ext}"
    file_path = os.path.join(destination_dir, unique_name)
    
    # Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(upload_file.file, buffer)
    
    return file_path