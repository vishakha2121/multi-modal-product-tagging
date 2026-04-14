from sqlalchemy.orm import Session
from .db import engine, SessionLocal
from .models import Base, Product, Tag

def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    # Add some default tags
    default_tags = [
        "cotton", "leather", "vintage", "wireless", "waterproof",
        "formal", "casual", "summer", "winter", "sports"
    ]
    for tag_name in default_tags:
        exists = db.query(Tag).filter(Tag.name == tag_name).first()
        if not exists:
            db.add(Tag(name=tag_name))
    db.commit()
    
    # Add a dummy product for testing
    if db.query(Product).count() == 0:
        p = Product(name="Sample Cotton Shirt", description="Soft cotton casual shirt")
        db.add(p)
        db.commit()
        # Assign some tags
        cotton_tag = db.query(Tag).filter(Tag.name == "cotton").first()
        casual_tag = db.query(Tag).filter(Tag.name == "casual").first()
        if cotton_tag:
            p.tags.append(cotton_tag)
        if casual_tag:
            p.tags.append(casual_tag)
        db.commit()
    db.close()

if __name__ == "__main__":
    init_db()