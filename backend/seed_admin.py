import asyncio
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from motor.motor_asyncio import AsyncIOMotorClient
from app.utils.password import hash_password
from datetime import datetime

async def seed_admin():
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
        
        # Check if admin already exists
        existing_admin = await admins_collection.find_one({"email": "admin@gramsahayak.com"})

        if existing_admin:
            print("Admin already exists!")
            print(f"Email: admin@gramsahayak.com")
            print("Password: admin123")
            return

        # Create admin - CHANGE THESE VALUES
        admin_data = {
            "name": "Admin",
            "email": "lavel@postoffice.com",  # Change this to your desired email
            "password": hash_password("khed@2026"),  # Change this to your desired password
            "role": "admin",
            "created_at": datetime.utcnow()
        }
        
        result = await admins_collection.insert_one(admin_data)
        
        if result.inserted_id:
            print("Admin created successfully!")
            print(f"Email: admin@gramsahayak.com")
            print("Password: admin123")
            print("Please change the password after first login!")
        else:
            print("Failed to create admin")
        
        client.close()
    except Exception as e:
        print(f"Error: {e}")
        print("Make sure your MongoDB connection string is correct in the .env file")

if __name__ == "__main__":
    asyncio.run(seed_admin())