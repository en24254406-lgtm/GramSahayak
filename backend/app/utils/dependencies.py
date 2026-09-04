from fastapi import Header, HTTPException
from app.utils.jwt_handler import decode_access_token

async def get_current_user(authorization: str = Header(...)):
    if not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=401,
            detail="Invalid authentication format"
        )
    
    token = authorization.split(" ")[1]
    payload = decode_access_token(token)
    
    if not payload:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )
    
    return payload

async def get_current_admin(authorization: str = Header(...)):
    payload = await get_current_user(authorization)
    
    if payload.get("role") != "admin":
        raise HTTPException(
            status_code=403,
            detail="Not authorized - admin access required"
        )
    
    return payload
