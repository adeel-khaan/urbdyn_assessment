from rest_framework.exceptions import ValidationError
from apps.users.services import get_or_create_user


class AuthenticatedMixin:
    def initialize_request(self, request, *args, **kwargs):
        req = super().initialize_request(request, *args, **kwargs)
        return req

    def initial(self, request, *args, **kwargs):
        super().initial(request, *args, **kwargs)
        username = request.META.get("HTTP_USER_NAME")
        email = request.META.get("HTTP_USER_EMAIL")

        if not username or not email:
            raise ValidationError(
                {"detail": "USER_NAME and USER_EMAIL headers are required."}
            )

        request.lunchbuddy_user = get_or_create_user(username=username, email=email)
