from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, HTTPException, Header

from app.database.database import users_collection
from app.utils.dependencies import get_current_admin, get_current_user
from app.utils.mongo_helpers import serialize_document

router = APIRouter(prefix="/users", tags=["Users"])


@router.get("")
async def get_users(authorization: str = Header(...)):
    await get_current_admin(authorization)

    users = []
    cursor = users_collection.find().sort("created_at", -1)

    async for user in cursor:
        users.append(serialize_document(user, exclude={"password"}))

    return users


@router.get("/me")
async def get_current_user_profile(authorization: str = Header(...)):
    payload = await get_current_user(authorization)

    user = await users_collection.find_one({"email": payload["email"]})

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return serialize_document(user, exclude={"password"})


@router.get("/{user_id}")
async def get_user(user_id: str, authorization: str = Header(...)):
    await get_current_admin(authorization)

    try:
        user = await users_collection.find_one({"_id": ObjectId(user_id)})
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid user ID")

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    return serialize_document(user, exclude={"password"})


@router.delete("/{user_id}")
async def delete_user(user_id: str, authorization: str = Header(...)):
    await get_current_admin(authorization)

    try:
        result = await users_collection.delete_one({"_id": ObjectId(user_id)})
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid user ID")

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="User not found")

    return {"message": "User deleted successfully"}
