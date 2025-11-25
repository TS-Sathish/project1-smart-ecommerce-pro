from fastapi import FastAPI, Depends, Header, HTTPException
from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine
from models import Base, Product
from schemas import ProductCreate, ProductRead
from typing import List
import jwt
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Product Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATABASE_URL = "mysql+pymysql://root:root@db:3306/ecommerce"

SECRET_KEY = "supersecret"
ALGORITHM = "HS256"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base.metadata.create_all(engine)

app = FastAPI(
    title="Product Service",
    docs_url="/api/products/docs",
    openapi_url="/api/products/openapi.json",
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_current_user_role(Authorization: str = Header(None)) -> str:
    if not Authorization or " " not in Authorization:
        raise HTTPException(status_code=403, detail="Missing token")
    token = Authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload.get("role", "user")
    except Exception:
        raise HTTPException(status_code=403, detail="Invalid token")


@app.get("/api/products", response_model=List[ProductRead])
def get_products(db=Depends(get_db)):
    products = db.query(Product).all()
    return products


@app.post("/api/products", response_model=dict)
def add_product(
    product: ProductCreate,
    role: str = Depends(get_current_user_role),
    db=Depends(get_db)
):
    if role != "admin":
        raise HTTPException(status_code=403, detail="Admin only")

    new_product = Product(name=product.name, price=product.price, image=product.image)
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return {"message": "Product added", "id": new_product.id}
