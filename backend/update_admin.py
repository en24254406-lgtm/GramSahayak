import asyncio
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from motor.motor_asyncio import AsyncIOMotorClient

async def update_admin():
    # MongoDB connection
    MONGO_URL = "mongodb+srv://shravanidesai052_db_user:sejal0528@postsahaycluster.hudjofy.mongodb.net/?appName=PostSahayCluster"
    DATABASE_NAME = "postsahay"
    
    # NEW CREDENTIALS - CHANGE THESE
    NEW_EMAIL = "lavel@postoffice.com"  # Change to your desired email
    # Use the pre-generated hash for "khed@2026"
    NEW_PASSWORD_HASH = "$2b$12$RLJbyi.cT4XboIhtDhU8TeoPOZOjDLGuQF29gwFUs2pJ9jntppGhK"
    OLD_EMAIL = "lavel@postoffice.com"  # Current email to update
    
    try:
        client = AsyncIOMotorClient(MONGO_URL, serverSelectionTimeoutMS=5000)
        db = client[DATABASE_NAME]
        admins_collection = db["admins"]
        
        # Test connection
        await client.admin.command('ping')
        print("Connected to MongoDB successfully")
        
        # Update admin
        result = await admins_collection.update_one(
            {"email": NEW_EMAIL},
            {
                "$set": {
                    "password": NEW_PASSWORD_HASH
                }
            }
        )
        
        print(f"Matched count: {result.matched_count}")
        print(f"Modified count: {result.modified_count}")
        
        if result.matched_count > 0:
            if result.modified_count > 0:
                print("Admin updated successfully!")
                print(f"Email: {NEW_EMAIL}")
                print(f"Password: khed@2026")
            else:
                print("Admin found but password might already be the same")
        else:
            print("No admin found with that email")
        
        client.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(update_admin())