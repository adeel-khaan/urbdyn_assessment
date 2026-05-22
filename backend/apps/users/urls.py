from django.urls import path
from .views import SetLocationView, MeView

urlpatterns = [
    path("me/", MeView.as_view(), name="user-me"),
    path("location/", SetLocationView.as_view(), name="user-set-location"),
]
