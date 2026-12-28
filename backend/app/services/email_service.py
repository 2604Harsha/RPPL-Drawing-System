import logging

from email.message import EmailMessage
from email.utils import formataddr

import aiosmtplib

from app.core.config import settings


logger = logging.getLogger(__name__)


class EmailService:

    @staticmethod
    async def send_email(
        recipient: str,
        subject: str,
        html_content: str,
        text_content: str
    ) -> bool:

        message = EmailMessage()

        message["From"] = formataddr(
            (
                settings.SMTP_SENDER_NAME,
                settings.SMTP_EMAIL
            )
        )

        message["To"] = recipient

        message["Subject"] = subject

        message.set_content(text_content)

        message.add_alternative(
            html_content,
            subtype="html"
        )

        try:

            await aiosmtplib.send(
                message,
                hostname=settings.SMTP_HOST,
                port=settings.SMTP_PORT,
                username=settings.SMTP_EMAIL,
                password=settings.SMTP_PASSWORD,
                start_tls=settings.SMTP_TLS,
                timeout=30
            )

            return True

        except Exception as exc:

            logger.error(
                "SMTP email delivery failed: %s",
                type(exc).__name__
            )

            return False