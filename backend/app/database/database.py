from motor.motor_asyncio import AsyncIOMotorClient

from app.config.settings import MONGO_URL, DATABASE_NAME


# MongoDB connection
try:
    client = AsyncIOMotorClient(MONGO_URL, serverSelectionTimeoutMS=5000)
    # Database
    db = client[DATABASE_NAME]

    # Collections
    users_collection = db["users"]
    admins_collection = db["admins"]
    schemes_collection = db["schemes"]
    notifications_collection = db["notifications"]
    visitors_collection = db["visitors"]
except Exception as e:
    print(f"Warning: MongoDB connection failed: {e}")
    client = None
    db = None
    users_collection = None
    admins_collection = None
    schemes_collection = None
    notifications_collection = None
    visitors_collection = None


# Test MongoDB connection
async def ping_database() -> bool:
    if client is None:
        print("Warning: MongoDB client is not initialized")
        return False
    try:
        await client.admin.command("ping")
        return True
    except Exception as e:
        print(f"Warning: MongoDB ping failed: {e}")
        return False