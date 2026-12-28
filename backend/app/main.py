from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

from app.api.v1.routes.auth import router as auth_router
from app.api.v1.routes.admin import router as admin_router


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION
)


# =========================================
# CORS CONFIGURATION
# =========================================

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        settings.FRONTEND_URL
    ],

    allow_credentials=True,

    allow_methods=[
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS"
    ],

    allow_headers=[
        "Authorization",
        "Content-Type"
    ]
)


# =========================================
# API ROUTERS
# =========================================

app.include_router(
    auth_router,
    prefix="/api/v1"
)

app.include_router(admin_router, prefix="/api/v1")

# =========================================
# ROOT API
# =========================================

@app.get("/")
async def root():

    return {
        "message": "RPPL DMS Backend",
        "version": settings.APP_VERSION,
        "status": "running"
    }


# =========================================
# HEALTH CHECK
# =========================================

@app.get("/health")
async def health():

    return {
        "status": "healthy"
    }