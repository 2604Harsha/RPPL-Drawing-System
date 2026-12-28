from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.core.security import hash_password
from app.models.user import User
from app.schemas.admin import (
    AdminCreateUserRequest,
    AdminDashboardStatsResponse,
    AdminUserResponse,
)

router = APIRouter(
    prefix="/admin",
    tags=["Service Admin"]
)


def require_service_admin(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role != "service_admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only Service Admins can access this resource."
        )
    return current_user


# =========================================
# DASHBOARD STATS
# =========================================

@router.get("/stats", response_model=AdminDashboardStatsResponse)
async def get_admin_stats(
    db: AsyncSession = Depends(get_db),
    _: User = Depends(require_service_admin),
):
    total_result = await db.execute(select(func.count(User.id)))
    total_users = total_result.scalar_one()

    active_result = await db.execute(
        select(func.count(User.id)).where(User.is_active.is_(True))
    )
    active_users = active_result.scalar_one()

    role_result = await db.execute(
        select(User.role, func.count(User.id)).group_by(User.role)
    )
    role_counts = {role: count for role, count in role_result.all()}

    return AdminDashboardStatsResponse(
        total_users=total_users,
        active_users=active_users,
        inactive_users=total_users - active_users,
        role_counts=role_counts,
    )


# =========================================
# LIST USERS (with optional search & role filter)
# =========================================

@router.get("/users", response_model=list[AdminUserResponse])
async def list_users(
    search: str | None = Query(default=None),
    role: str | None = Query(default=None),
    db: AsyncSession = Depends(get_db),
    _: User = Depends(require_service_admin),
):
    query = select(User).order_by(User.id.desc())

    if role and role != "all":
        query = query.where(User.role == role)

    if search:
        pattern = f"%{search.strip()}%"
        query = query.where(
            User.full_name.ilike(pattern)
            | User.email.ilike(pattern)
            | User.employee_id.ilike(pattern)
        )

    result = await db.execute(query)
    return result.scalars().all()


# =========================================
# CREATE USER
# =========================================

@router.post(
    "/users",
    response_model=AdminUserResponse,
    status_code=status.HTTP_201_CREATED
)
async def create_user(
    data: AdminCreateUserRequest,
    db: AsyncSession = Depends(get_db),
    _: User = Depends(require_service_admin),
):
    # Check duplicate email
    existing_email = await db.execute(
        select(User).where(User.email == str(data.email).lower())
    )
    if existing_email.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists."
        )

    # Check duplicate employee_id
    existing_emp = await db.execute(
        select(User).where(User.employee_id == data.employee_id.strip())
    )
    if existing_emp.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this Employee ID already exists."
        )

    new_user = User(
        employee_id=data.employee_id.strip(),
        full_name=data.full_name.strip(),
        email=str(data.email).lower(),
        password_hash=hash_password(data.password),
        role=data.role.value,
        department=data.department,
        is_active=True,
    )

    db.add(new_user)
    await db.commit()
    await db.refresh(new_user)

    return new_user