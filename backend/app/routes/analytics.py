from datetime import datetime, timedelta
from fastapi import APIRouter, Request, Header
from app.database.database import visitors_collection
from app.utils.mongo_helpers import serialize_document

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.post("/track-visit")
async def track_visit(request: Request):
    """Track a visitor to the website"""
    try:
        # Get client info
        client_host = request.client.host if request.client else "unknown"
        user_agent = request.headers.get("user-agent", "unknown")
        referer = request.headers.get("referer", "direct")
        path = request.url.path
        
        # Create visitor record
        visitor_data = {
            "ip_address": client_host,
            "user_agent": user_agent,
            "referer": referer,
            "page": path,
            "timestamp": datetime.utcnow(),
            "date": datetime.utcnow().strftime("%Y-%m-%d")
        }
        
        # Insert into database
        await visitors_collection.insert_one(visitor_data)
        
        return {"status": "tracked"}
    except Exception as e:
        print(f"Error tracking visit: {e}")
        return {"status": "error"}


@router.get("/visitor-stats")
async def get_visitor_stats():
    """Get visitor statistics for admin dashboard"""
    try:
        now = datetime.utcnow()
        today_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
        week_start = today_start - timedelta(days=7)
        month_start = today_start - timedelta(days=30)
        
        # Total visitors (unique by IP)
        total_visitors = await visitors_collection.distinct("ip_address")
        total_count = len(total_visitors)
        
        # Today's visitors
        today_visitors = await visitors_collection.distinct(
            "ip_address",
            {"timestamp": {"$gte": today_start}}
        )
        today_count = len(today_visitors)
        
        # This week's visitors
        week_visitors = await visitors_collection.distinct(
            "ip_address",
            {"timestamp": {"$gte": week_start}}
        )
        week_count = len(week_visitors)
        
        # This month's visitors
        month_visitors = await visitors_collection.distinct(
            "ip_address",
            {"timestamp": {"$gte": month_start}}
        )
        month_count = len(month_visitors)
        
        # Daily visits for the last 7 days
        daily_stats = []
        for i in range(7):
            day_start = today_start - timedelta(days=i)
            day_end = day_start + timedelta(days=1)
            
            day_visitors = await visitors_collection.distinct(
                "ip_address",
                {"timestamp": {"$gte": day_start, "$lt": day_end}}
            )
            
            daily_stats.append({
                "date": day_start.strftime("%Y-%m-%d"),
                "count": len(day_visitors)
            })
        
        daily_stats.reverse()
        
        return {
            "total_visitors": total_count,
            "today_visitors": today_count,
            "week_visitors": week_count,
            "month_visitors": month_count,
            "daily_stats": daily_stats
        }
    except Exception as e:
        print(f"Error getting visitor stats: {e}")
        return {
            "total_visitors": 0,
            "today_visitors": 0,
            "week_visitors": 0,
            "month_visitors": 0,
            "daily_stats": []
        }
