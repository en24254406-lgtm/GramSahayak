from fastapi import APIRouter

from app.database.database import notifications_collection
from app.utils.mongo_helpers import serialize_document

router = APIRouter(prefix="/notifications", tags=["Notifications"])


@router.get("")
async def list_notifications():
    notifications = []
    cursor = notifications_collection.find().sort("created_at", -1).limit(50)

    async for n in cursor:
        notifications.append(serialize_document(n))

    return notifications
