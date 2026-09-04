from datetime import datetime

from fastapi import APIRouter, HTTPException
from app.schemas.user_schema import UserRegister, UserLogin
from app.schemas.admin_schema import AdminLogin
from app.database.database import users_collection, admins_collection
from app.utils.password import hash_password, verify_password
from app.utils.jwt_handler import create_access_token

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register")
async def register(user: UserRegister):
    existing_user = await users_collection.find_one({"email": user.email})

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    user_data = user.model_dump()
    user_data["password"] = hash_password(user.password)
    user_data["role"] = "user"
    user_data["status"] = "active"
    user_data["created_at"] = datetime.utcnow()

    await users_collection.insert_one(user_data)

    return {"message": "User registered successfully"}


@router.post("/login")
async def login(user: UserLogin):
    db_user = await users_collection.find_one({"email": user.email})

    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    if not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid password")

    token = create_access_token(
        {"email": db_user["email"], "role": db_user["role"]}
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "name": db_user["full_name"],
            "email": db_user["email"],
            "role": db_user["role"],
        },
    }


@router.post("/admin-login")
async def admin_login(admin: AdminLogin):
    db_admin = await admins_collection.find_one({"email": admin.email})

    if not db_admin:
        raise HTTPException(status_code=404, detail="Admin not found")

    if not verify_password(admin.password, db_admin["password"]):
        raise HTTPException(status_code=401, detail="Invalid password")

    token = create_access_token({"email": db_admin["email"], "role": "admin"})

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "name": db_admin["name"],
            "email": db_admin["email"],
            "role": "admin",
        },
    }
