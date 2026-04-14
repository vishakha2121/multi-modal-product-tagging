from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import products_router, tags_router, predict_router, dashboard_router
from .database.db import engine
from .database.models import Base
from .database.seed import init_db

# Create tables and seed
Base.metadata.create_all(bind=engine)
init_db()

app = FastAPI(title="Multi-Modal Product Tagging API", version="1.0")

# CORS must be the first middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(products_router)
app.include_router(tags_router)
app.include_router(predict_router)
app.include_router(dashboard_router)

@app.get("/")
def root():
    return {"message": "Multi-Modal Product Tagging API is running"}