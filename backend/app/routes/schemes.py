from datetime import datetime

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, HTTPException, Header

from app.schemas.scheme_schema import SchemeCreate, SchemeUpdate, SchemeResponse
from app.database.database import schemes_collection
from app.utils.dependencies import get_current_admin
from app.utils.mongo_helpers import serialize_document

router = APIRouter(prefix="/schemes", tags=["Schemes"])


@router.post("", response_model=SchemeResponse)
async def create_scheme(scheme: SchemeCreate, authorization: str = Header(...)):
    admin_data = await get_current_admin(authorization)

    scheme_data = scheme.model_dump()
    scheme_data["created_by"] = str(admin_data.get("sub"))  # Admin ID from JWT
    scheme_data["admin_name"] = admin_data.get("email")  # Admin email as name
    scheme_data["created_at"] = datetime.utcnow()
    scheme_data["updated_at"] = datetime.utcnow()

    result = await schemes_collection.insert_one(scheme_data)

    if not result.inserted_id:
        raise HTTPException(status_code=500, detail="Failed to create scheme")

    created = await schemes_collection.find_one({"_id": result.inserted_id})
    return serialize_document(created)


@router.get("")
async def get_schemes():
    schemes = []
    # Show all schemes, with preference for active ones
    cursor = schemes_collection.find().sort("created_at", -1)

    async for scheme in cursor:
        schemes.append(serialize_document(scheme))

    return schemes


@router.get("/category/{category}")
async def get_schemes_by_category(category: str):
    schemes = []
    # Filter by category
    cursor = schemes_collection.find(
        {"category": category}
    )

    async for scheme in cursor:
        schemes.append(serialize_document(scheme))

    return schemes


@router.get("/search/{query}")
async def search_schemes(query: str):
    schemes = []
    # Filter by search query
    cursor = schemes_collection.find(
        {
            "$or": [
                {"name": {"$regex": query, "$options": "i"}},
                {"description": {"$regex": query, "$options": "i"}},
                {"department": {"$regex": query, "$options": "i"}},
                {"category": {"$regex": query, "$options": "i"}},
            ]
        }
    )

    async for scheme in cursor:
        schemes.append(serialize_document(scheme))

    return schemes


@router.get("/{scheme_id}")
async def get_scheme(scheme_id: str):
    try:
        scheme = await schemes_collection.find_one({"_id": ObjectId(scheme_id)})
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid scheme ID")

    if not scheme:
        raise HTTPException(status_code=404, detail="Scheme not found")

    return serialize_document(scheme)


@router.put("/{scheme_id}", response_model=SchemeResponse)
async def update_scheme(
    scheme_id: str,
    scheme_update: SchemeUpdate,
    authorization: str = Header(...),
):
    await get_current_admin(authorization)

    try:
        existing_scheme = await schemes_collection.find_one(
            {"_id": ObjectId(scheme_id)}
        )
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid scheme ID")

    if not existing_scheme:
        raise HTTPException(status_code=404, detail="Scheme not found")

    update_data = scheme_update.model_dump(exclude_unset=True)
    update_data["updated_at"] = datetime.utcnow()

    await schemes_collection.update_one(
        {"_id": ObjectId(scheme_id)},
        {"$set": update_data},
    )

    updated_scheme = await schemes_collection.find_one({"_id": ObjectId(scheme_id)})
    return serialize_document(updated_scheme)


@router.delete("/{scheme_id}")
async def delete_scheme(scheme_id: str, authorization: str = Header(...)):
    await get_current_admin(authorization)

    try:
        result = await schemes_collection.delete_one({"_id": ObjectId(scheme_id)})
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid scheme ID")

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Scheme not found")

    return {"message": "Scheme deleted successfully"}
