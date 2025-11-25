from fastapi import FastAPI, HTTPException
from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine
from models import Base, User
from schemas import UserCreate, UserLogin, TokenResponse
from passlib.hash import bcrypt
import jwt
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Auth Service")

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
    title="Auth Service",
    docs_url="/api/auth/docs",
    openapi_url="/api/auth/openapi.json",
)


@app.post("/api/auth/register", response_model=dict)
def register(user: UserCreate):
    db = SessionLocal()
    existing = db.query(User).filter(User.username == user.username).first()
    if existing:
        raise HTTPException(status_code=400, detail="Username already taken")

    hashed = bcrypt.hash(user.password)
    new_user = User(username=user.username, password=hashed, role="admin" if user.username == "admin" else "user")
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"message": "User registered successfully"}


@app.post("/api/auth/login", response_model=TokenResponse)
def login(creds: UserLogin):
    db = SessionLocal()
    user = db.query(User).filter(User.username == creds.username).first()
    if not user or not bcrypt.verify(creds.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token_data = {"sub": user.username, "role": user.role}
    token = jwt.encode(token_data, SECRET_KEY, algorithm=ALGORITHM)
    return TokenResponse(token=token)
