from enum import Enum

from pydantic import (
    BaseModel,
    EmailStr,
    Field,
    ConfigDict
)


class UserRole(str, Enum):

    SERVICE_ADMIN = "service_admin"
    CLIENT = "client"
    COORDINATOR = "coordinator"
    DESIGNER = "designer"
    MANAGER = "manager"


class LoginRequest(BaseModel):

    email: EmailStr

    password: str = Field(
        min_length=1,
        max_length=128
    )

    role: UserRole


class UserResponse(BaseModel):

    id: int
    employee_id: str
    full_name: str
    email: EmailStr
    role: UserRole
    department: str | None = None
    is_active: bool

    model_config = ConfigDict(
        from_attributes=True
    )


class LoginResponse(BaseModel):

    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class MessageResponse(BaseModel):

    message: str

class ForgotPasswordRequest(BaseModel):

    email: EmailStr


class ResetPasswordRequest(BaseModel):

    token: str = Field(min_length=1)

    new_password: str = Field(
        min_length=8,
        max_length=128
    )

    confirm_password: str = Field(
        min_length=8,
        max_length=128
    )

class AdminCreateUserRequest(BaseModel):
    employee_id: str = Field(..., min_length=2, max_length=50)
    full_name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)
    role: UserRole
    department: str | None = None


class AdminUserResponse(BaseModel):
    id: int
    employee_id: str
    full_name: str
    email: EmailStr
    role: UserRole
    department: str | None = None
    is_active: bool

    model_config = ConfigDict(from_attributes=True)


class AdminDashboardStatsResponse(BaseModel):
    total_users: int
    active_users: int
    inactive_users: int
    role_counts: dict[str, int]