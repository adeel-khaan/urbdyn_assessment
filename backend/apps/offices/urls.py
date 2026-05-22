from django.urls import path
from .views import OfficeListView

urlpatterns = [
    path("", OfficeListView.as_view(), name="office-list"),
]
