import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.utils.password import hash_password

# Generate hash for the new password
new_password = "khed@2026"
password_hash = hash_password(new_password)

print(f"Password: {new_password}")
print(f"Hash: {password_hash}")