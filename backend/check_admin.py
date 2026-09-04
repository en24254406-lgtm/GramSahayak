import asyncio
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from motor.motor_asyncio import AsyncIOMotorClient

async def check_admin():
    # MongoDB connection
    MONGO_URL = "mongodb+srv://shravanidesai052_db_user:sejal0528@postsahaycluster.hudjofy.mongodb.net/?appName=PostSahayCluster"
    DATABASE_NAME = "postsahay"
    
    try:
        client = AsyncIOMotorClient(MONGO_URL, serverSelectionTimeoutMS=5000)
        db = client[DATABASE_NAME]
        admins_collection = db["admins"]
        
        # Test connection
        await client.admin.command('ping')
        print("Connected to MongoDB successfully")
        
        # Get the admin
        admin = await admins_collection.find_one({"email": "lavel@postoffice.com"})
        
        if admin:
            print(f"Admin found:")
            print(f"  Email: {admin.get('email')}")
            print(f"  Name: {admin.get('name')}")
            print(f"  Password hash: {admin.get('password')}")
            print(f"  Role: {admin.get('role')}")
        else:
            print("Admin not found")
        
        client.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(check_admin())