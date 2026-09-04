import asyncio
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from motor.motor_asyncio import AsyncIOMotorClient

async def list_admins():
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
        
        # List all admins
        admins = await admins_collection.find().to_list(length=None)
        
        if admins:
            print(f"Found {len(admins)} admin(s):")
            for admin in admins:
                print(f"  - Email: {admin.get('email')}")
                print(f"    Name: {admin.get('name')}")
                print(f"    Role: {admin.get('role')}")
                print(f"    Created: {admin.get('created_at')}")
                print()
        else:
            print("No admins found in database")
        
        client.close()
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    asyncio.run(list_admins())