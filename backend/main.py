from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path

from app.routes import auth, schemes, users, admin, dashboard, notifications, ai, analytics
from app.database.database import ping_database


@asynccontextmanager
async def lifespan(app: FastAPI):
    db_connected = await ping_database()
    if db_connected:
        print("Database connected successfully")
    else:
        print("Warning: Database connection failed, running in degraded mode")
    yield


app = FastAPI(
    title="PostSahay API",
    version="1.0",
    lifespan=lifespan,
)

# Serve static files (e.g., uploaded images)
static_path = Path(__file__).resolve().parent / "app" / "static"
static_path.mkdir(parents=True, exist_ok=True)
app.mount("/static", StaticFiles(directory=str(static_path)), name="static")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5175",
    "http://localhost:5178",
    "http://127.0.0.1:5178",
    "http://localhost:5179",
    "http://127.0.0.1:5179",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001",
    "http://localhost:3005",
    "http://127.0.0.1:3005",
    "http://localhost:3006",
    "http://127.0.0.1:3006",
    "http://localhost:3007",
    "http://127.0.0.1:3007",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(schemes.router)
app.include_router(users.router)
app.include_router(admin.router)
app.include_router(dashboard.router)
app.include_router(notifications.router)
app.include_router(ai.router)
app.include_router(analytics.router)


@app.get("/")
async def root():
    return {"message": "PostSahay API Running Successfully"}


@app.get("/health")
async def health_check():
    await ping_database()
    return {"status": "ok", "database": "connected"}
