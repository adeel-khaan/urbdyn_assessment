from .models import User


def get_or_create_user(username: str, email: str) -> User:
    user, _ = User.objects.get_or_create(
        username=username,
        defaults={"email": email},
    )
    return user


def set_user_location(user: User, office) -> User:
    user.office = office
    user.save(update_fields=["office", "updated_at"])
    return user
