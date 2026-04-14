from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database.db import get_db
from ..database.models import Product as DBProduct, Tag as DBTag
from ..models.product import ProductCreate, ProductUpdate, ProductResponse

router = APIRouter(prefix="/products", tags=["Products"])

@router.post("/", response_model=ProductResponse)
def create_product(product: ProductCreate, db: Session = Depends(get_db)):
    db_product = DBProduct(name=product.name, description=product.description, image_url=product.image_url)
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@router.get("/", response_model=List[ProductResponse])
def list_products(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    products = db.query(DBProduct).offset(skip).limit(limit).all()
    result = []
    for p in products:
        tag_names = [t.name for t in p.tags]
        result.append(ProductResponse(id=p.id, name=p.name, description=p.description, image_url=p.image_url, created_at=p.created_at, tags=tag_names))
    return result

@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(DBProduct).filter(DBProduct.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    tag_names = [t.name for t in product.tags]
    return ProductResponse(id=product.id, name=product.name, description=product.description, image_url=product.image_url, created_at=product.created_at, tags=tag_names)

@router.put("/{product_id}", response_model=ProductResponse)
def update_product(product_id: int, product: ProductUpdate, db: Session = Depends(get_db)):
    db_product = db.query(DBProduct).filter(DBProduct.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    db_product.name = product.name
    db_product.description = product.description
    db_product.image_url = product.image_url
    db.commit()
    db.refresh(db_product)
    tag_names = [t.name for t in db_product.tags]
    return ProductResponse(id=db_product.id, name=db_product.name, description=db_product.description, image_url=db_product.image_url, created_at=db_product.created_at, tags=tag_names)

@router.delete("/{product_id}")
def delete_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(DBProduct).filter(DBProduct.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    db.delete(product)
    db.commit()
    return {"message": "Product deleted"}

@router.post("/{product_id}/tags/{tag_id}")
def assign_tag(product_id: int, tag_id: int, db: Session = Depends(get_db)):
    product = db.query(DBProduct).filter(DBProduct.id == product_id).first()
    tag = db.query(DBTag).filter(DBTag.id == tag_id).first()
    if not product or not tag:
        raise HTTPException(status_code=404, detail="Product or tag not found")
    if tag not in product.tags:
        product.tags.append(tag)
        db.commit()
    return {"message": "Tag assigned"}

@router.delete("/{product_id}/tags/{tag_id}")
def remove_tag(product_id: int, tag_id: int, db: Session = Depends(get_db)):
    product = db.query(DBProduct).filter(DBProduct.id == product_id).first()
    tag = db.query(DBTag).filter(DBTag.id == tag_id).first()
    if not product or not tag:
        raise HTTPException(status_code=404, detail="Product or tag not found")
    if tag in product.tags:
        product.tags.remove(tag)
        db.commit()
    return {"message": "Tag removed"}