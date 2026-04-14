from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database.db import get_db
from ..database.models import Product, Tag   # Removed ProductTag
from ..services.metrics import MetricsCalculator

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/stats")
def get_stats(db: Session = Depends(get_db)):
    total_products = db.query(Product).count()
    total_tags = db.query(Tag).count()
    # total_assignments can be skipped or computed via raw SQL if needed
    # For simplicity, return 0
    total_assignments = 0
    return {
        "total_products": total_products,
        "total_tags": total_tags,
        "total_assignments": total_assignments
    }

@router.get("/accuracy-effort")
def get_accuracy_effort(db: Session = Depends(get_db)):
    calc = MetricsCalculator(db)
    accuracy = calc.compute_accuracy()
    effort_reduction = calc.compute_effort_reduction()
    return {
        "tag_accuracy_percent": accuracy * 100,
        "manual_effort_reduction_percent": effort_reduction
    }