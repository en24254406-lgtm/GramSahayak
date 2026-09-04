import asyncio
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from motor.motor_asyncio import AsyncIOMotorClient
from app.utils.password import verify_password

async def test_password():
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
            stored_hash = admin.get('password')
            test_password = "khed@2026"
            
            print(f"Testing password: {test_password}")
            print(f"Against hash: {stored_hash}")
            
            result = verify_password(test_password, stored_hash)
            print(f"Password verification result: {result}")
            
            if result:
                print("Password is correct!")
            else:
                print("Password verification failed")
        else:
            print("Admin not found")
        
        client.close()
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    asyncio.run(test_password())