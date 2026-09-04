from datetime import datetime
from pathlib import Path

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import APIRouter, HTTPException, Header, UploadFile, File, Form

from app.schemas.admin_schema import AdminCreate, AdminResponse
from app.database.database import admins_collection, notifications_collection
from app.utils.dependencies import get_current_admin
from app.utils.password import hash_password
from app.utils.mongo_helpers import serialize_document

router = APIRouter(prefix="/admin", tags=["Admin Management"])


@router.get("/seed-admin")
async def seed_admin():
    """Temporary endpoint to create initial admin without authentication"""
    try:
        existing_admin = await admins_collection.find_one({"email": "admin@gramsahayak.com"})
        
        if existing_admin:
            return {"message": "Admin already exists", "email": "admin@gramsahayak.com", "password": "admin123"}
        
        admin_data = {
            "name": "Admin",
            "email": "admin@gramsahayak.com",
            "password": hash_password("admin123"),
            "role": "admin",
            "created_at": datetime.utcnow()
        }
        
        result = await admins_collection.insert_one(admin_data)
        
        if result.inserted_id:
            return {
                "message": "Admin created successfully",
                "email": "admin@gramsahayak.com",
                "password": "admin123",
                "note": "Please change the password after first login!"
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to create admin")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating admin: {str(e)}")


@router.post("/create", response_model=AdminResponse)
async def create_admin(admin: AdminCreate, authorization: str = Header(...)):
    await get_current_admin(authorization)

    existing_admin = await admins_collection.find_one({"email": admin.email})

    if existing_admin:
        raise HTTPException(
            status_code=400,
            detail="Admin with this email already exists",
        )

    admin_data = admin.model_dump()
    admin_data["password"] = hash_password(admin.password)
    admin_data["role"] = "admin"
    admin_data["created_at"] = datetime.utcnow()

    result = await admins_collection.insert_one(admin_data)

    if not result.inserted_id:
        raise HTTPException(status_code=500, detail="Failed to create admin")

    created = await admins_collection.find_one({"_id": result.inserted_id})
    return serialize_document(created, exclude={"password"})


@router.get("/list", response_model=list[AdminResponse])
async def get_admins(authorization: str = Header(...)):
    await get_current_admin(authorization)

    admins = []
    cursor = admins_collection.find().sort("created_at", -1)

    async for admin in cursor:
        admins.append(serialize_document(admin, exclude={"password"}))

    return admins


@router.delete("/{admin_id}")
async def delete_admin(admin_id: str, authorization: str = Header(...)):
    await get_current_admin(authorization)

    try:
        result = await admins_collection.delete_one({"_id": ObjectId(admin_id)})
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid admin ID")

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Admin not found")

    return {"message": "Admin deleted successfully"}


@router.post("/notifications")
async def create_notification(
    title: str = Form(...),
    message: str = Form(...),
    image: UploadFile | None = File(None),
    authorization: str = Header(...),
):
    admin_data = await get_current_admin(authorization)

    image_url = None
    if image:
        # Save uploaded image under app/static/notifications
        static_dir = Path(__file__).resolve().parent.parent / "static" / "notifications"
        static_dir.mkdir(parents=True, exist_ok=True)
        suffix = Path(image.filename).suffix or ""
        filename = f"{ObjectId()}{suffix}"
        file_path = static_dir / filename
        content = await image.read()
        file_path.write_bytes(content)
        image_url = f"/static/notifications/{filename}"

    notification = {
        "title": title,
        "message": message,
        "image_url": image_url,
        "created_by": str(admin_data.get("sub")),
        "admin_name": admin_data.get("email"),
        "created_at": datetime.utcnow(),
    }

    result = await notifications_collection.insert_one(notification)
    if not result.inserted_id:
        raise HTTPException(status_code=500, detail="Failed to create notification")

    created = await notifications_collection.find_one({"_id": result.inserted_id})
    return serialize_document(created)


@router.delete("/notifications/{notification_id}")
async def delete_notification(notification_id: str, authorization: str = Header(...)):
    await get_current_admin(authorization)

    try:
        # Get notification to check for image file to delete
        notification = await notifications_collection.find_one({"_id": ObjectId(notification_id)})
        if not notification:
            raise HTTPException(status_code=404, detail="Notification not found")

        # Delete image file if exists
        if notification.get("image_url"):
            image_filename = notification["image_url"].split("/")[-1]
            static_dir = Path(__file__).resolve().parent.parent / "static" / "notifications"
            image_path = static_dir / image_filename
            if image_path.exists():
                image_path.unlink()

        # Delete notification from database
        result = await notifications_collection.delete_one({"_id": ObjectId(notification_id)})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Notification not found")

        return {"message": "Notification deleted successfully"}
    except InvalidId:
        raise HTTPException(status_code=400, detail="Invalid notification ID")
