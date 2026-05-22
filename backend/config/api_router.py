from django.urls import path, include

urlpatterns = [
    path("health/", include("apps.health.urls")),
    path("users/", include("apps.users.urls")),
    path("offices/", include("apps.offices.urls")),
    path("bookings/", include("apps.bookings.urls")),
]
