from fastapi import APIRouter, Depends

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.dependencies import get_current_user

from app.models.user import User

from app.schemas.auth import (
    LoginRequest,
    LoginResponse,
    UserResponse,
    MessageResponse,
    ForgotPasswordRequest,
    ResetPasswordRequest,
)

from app.services.auth_service import AuthService


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# =========================================
# USER LOGIN
# =========================================

@router.post(
    "/login",
    response_model=LoginResponse
)
async def login(
    data: LoginRequest,
    db: AsyncSession = Depends(get_db)
):

    service = AuthService(db)

    return await service.login(data)


# =========================================
# CURRENT LOGGED-IN USER
# =========================================

@router.get(
    "/me",
    response_model=UserResponse
)
async def get_profile(
    current_user: User = Depends(get_current_user)
):

    return current_user


# =========================================
# LOGOUT
# =========================================

@router.post(
    "/logout",
    response_model=MessageResponse
)
async def logout():

    return {
        "message": "Logout successful. Clear the client session."
    }


# =========================================
# FORGOT PASSWORD
# =========================================

@router.post(
    "/forgot-password",
    response_model=MessageResponse
)
async def forgot_password(
    data: ForgotPasswordRequest,
    db: AsyncSession = Depends(get_db)
):

    service = AuthService(db)

    return await service.forgot_password(data)


# =========================================
# RESET PASSWORD
# =========================================

@router.post(
    "/reset-password",
    response_model=MessageResponse
)
async def reset_password(
    data: ResetPasswordRequest,
    db: AsyncSession = Depends(get_db)
):

    service = AuthService(db)

    return await service.reset_password(data)