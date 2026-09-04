from fastapi import APIRouter, Header

from app.database.database import users_collection, schemes_collection, admins_collection
from app.utils.dependencies import get_current_admin
from app.utils.mongo_helpers import serialize_document

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/stats")
async def get_dashboard_stats(authorization: str = Header(...)):
    await get_current_admin(authorization)

    total_users = await users_collection.count_documents({})
    total_schemes = await schemes_collection.count_documents({})
    total_admins = await admins_collection.count_documents({})
    active_schemes = await schemes_collection.count_documents({"status": "active"})

    return {
        "total_users": total_users,
        "total_schemes": total_schemes,
        "total_admins": total_admins,
        "active_schemes": active_schemes,
        "pending_schemes": total_schemes - active_schemes,
    }


@router.get("/recent-schemes")
async def get_recent_schemes(authorization: str = Header(...)):
    await get_current_admin(authorization)

    schemes = []
    cursor = schemes_collection.find().sort("created_at", -1).limit(10)

    async for scheme in cursor:
        schemes.append(serialize_document(scheme))

    return schemes


@router.get("/recent-users")
async def get_recent_users(authorization: str = Header(...)):
    await get_current_admin(authorization)

    users = []
    cursor = users_collection.find().sort("created_at", -1).limit(10)

    async for user in cursor:
        users.append(serialize_document(user, exclude={"password"}))

    return users


@router.get("/schemes-by-category")
async def get_schemes_by_category(authorization: str = Header(...)):
    await get_current_admin(authorization)

    pipeline = [
        {
            "$group": {
                "_id": "$category",
                "count": {"$sum": 1},
            }
        },
        {"$sort": {"count": -1}},
    ]

    categories = []
    cursor = schemes_collection.aggregate(pipeline)

    async for category in cursor:
        categories.append(
            {
                "category": category["_id"] or "Uncategorized",
                "count": category["count"],
            }
        )

    return categories
