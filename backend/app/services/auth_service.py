from urllib.parse import quote

from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.security import (
    verify_password,
    hash_password,
    create_access_token,
    create_password_reset_token,
    verify_password_reset_token,
)

from app.repositories.user_repository import UserRepository

from app.schemas.auth import (
    LoginRequest,
    LoginResponse,
    UserResponse,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    MessageResponse,
)

from app.services.email_service import EmailService
from app.services.email_templates import password_recovery_template  # Adjust path if needed


class AuthService:

    def __init__(self, db: AsyncSession):
        self.repository = UserRepository(db)

    async def login(
        self,
        data: LoginRequest
    ) -> LoginResponse:

        user = await self.repository.get_by_email(
            str(data.email)
        )

        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )

        if not verify_password(
            data.password,
            user.password_hash
        ):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )

        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account is inactive"
            )

        if user.role != data.role.value:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account does not have access to this role"
            )

        token = create_access_token(
            user.id
        )

        return LoginResponse(
            access_token=token,
            token_type="bearer",
            user=UserResponse.model_validate(user)
        )

    async def forgot_password(
        self,
        data: ForgotPasswordRequest
    ) -> MessageResponse:

        generic_response = MessageResponse(
            message="If an account with that email exists, a password reset link has been sent."
        )

        user = await self.repository.get_by_email(
            str(data.email)
        )

        if not user or not user.is_active:
            return generic_response

        reset_token = create_password_reset_token(user.id)
        encoded_email = quote(user.email, safe="")

        reset_link = (
            f"{settings.FRONTEND_URL.rstrip('/')}/reset-password"
            f"?token={reset_token}&email={encoded_email}"
        )

        full_name = getattr(user, "full_name", user.email)

        html_content = password_recovery_template(
            full_name=full_name,
            reset_link=reset_link,
        )

        text_content = (
            f"Hello {full_name},\n\n"
            f"We received a request to reset your RPPL DMS account password.\n"
            f"Reset your password using the link below (expires in 15 minutes):\n"
            f"{reset_link}\n\n"
            f"If you did not request a password reset, please ignore this email."
        )

        await EmailService.send_email(
            recipient=user.email,
            subject="RPPL DMS - Password Recovery",
            html_content=html_content,
            text_content=text_content,
        )

        return generic_response

    async def reset_password(
        self,
        data: ResetPasswordRequest
    ) -> MessageResponse:

        if data.new_password != data.confirm_password:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Passwords do not match"
            )

        user_id = verify_password_reset_token(data.token)

        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid or expired password reset token"
            )

        user = await self.repository.get_by_id(user_id)

        if not user or not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid or expired password reset token"
            )

        new_hash = hash_password(data.new_password)

        await self.repository.update_password(user, new_hash)

        return MessageResponse(
            message="Password has been reset successfully."
        )