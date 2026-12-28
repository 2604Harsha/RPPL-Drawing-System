import asyncio

from getpass import getpass

from app.core.database import (
    Base,
    engine,
    AsyncSessionLocal
)

from app.core.security import hash_password

from app.models.user import User

from app.schemas.auth import UserRole

from app.repositories.user_repository import UserRepository


async def main():

    # Initial local database table creation

    async with engine.begin() as connection:

        await connection.run_sync(
            Base.metadata.create_all
        )

    async with AsyncSessionLocal() as db:

        repository = UserRepository(db)

        print("\n===== RPPL DMS CREATE USER =====\n")

        employee_id = input(
            "Employee ID: "
        ).strip()

        full_name = input(
            "Full Name: "
        ).strip()

        email = input(
            "Email Address: "
        ).strip().lower()

        existing_user = await repository.get_by_email(
            email
        )

        if existing_user:

            print("User already exists.")
            return

        print("\nAvailable Roles:\n")

        roles = list(UserRole)

        for index, role in enumerate(roles, start=1):

            print(
                f"{index}. {role.value}"
            )

        try:

            choice = int(
                input("\nSelect Role: ")
            )

            if choice < 1 or choice > len(roles):

                print("Invalid role.")
                return

            selected_role = roles[choice - 1].value

        except ValueError:

            print("Invalid selection.")
            return

        department = input(
            "Department: "
        ).strip()

        password = getpass(
            "Password: "
        )

        if len(password) < 12:

            print(
                "Password must contain at least 12 characters."
            )

            return

        confirm_password = getpass(
            "Confirm Password: "
        )

        if password != confirm_password:

            print("Passwords do not match.")
            return

        user = User(
            employee_id=employee_id,
            full_name=full_name,
            email=email,
            password_hash=hash_password(password),
            role=selected_role,
            department=department or None,
            is_active=True
        )

        await repository.create_user(user)

        print("\nUser created successfully.")

        print(f"Name: {full_name}")
        print(f"Email: {email}")
        print(f"Role: {selected_role}")

    await engine.dispose()


if __name__ == "__main__":

    asyncio.run(main())