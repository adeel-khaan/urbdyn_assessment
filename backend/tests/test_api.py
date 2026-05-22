import pytest
from rest_framework.test import APIClient
from apps.offices.models import Office
from apps.users.models import User


@pytest.fixture
def office(db):
    return Office.objects.create(code="NYC", name="New York HQ", city="New York", country="USA")


@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def auth_headers():
    return {"HTTP_USER_NAME": "testuser", "HTTP_USER_EMAIL": "testuser@example.com"}


@pytest.mark.django_db
class TestOfficeAPI:
    def test_list_offices(self, api_client, office):
        response = api_client.get("/api/v1/offices/")
        assert response.status_code == 200
        assert response.data["success"] is True
        assert len(response.data["data"]) >= 1


@pytest.mark.django_db
class TestUserAPI:
    def test_set_location(self, api_client, office, auth_headers):
        response = api_client.post(
            "/api/v1/users/location/",
            {"office_code": "NYC"},
            **auth_headers,
        )
        assert response.status_code == 200
        assert response.data["data"]["office"]["code"] == "NYC"

    def test_set_invalid_location(self, api_client, auth_headers):
        response = api_client.post(
            "/api/v1/users/location/",
            {"office_code": "INVALID"},
            **auth_headers,
        )
        assert response.status_code == 400

    def test_me_endpoint(self, api_client, auth_headers):
        response = api_client.get("/api/v1/users/me/", **auth_headers)
        assert response.status_code == 200
        assert response.data["data"]["username"] == "testuser"

    def test_missing_headers_returns_400(self, api_client):
        response = api_client.get("/api/v1/users/me/")
        assert response.status_code == 400


@pytest.mark.django_db
class TestBookingAPI:
    def test_create_booking(self, api_client, office, auth_headers):
        from datetime import date, timedelta
        # Create the testuser in DB with the office already set
        testuser = User.objects.create(username="testuser", email="testuser@example.com", office=office)
        buddy_user = User.objects.create(username="buddy", email="buddy@example.com", office=office)

        monday = date.today()
        while monday.weekday() != 0:
            monday += timedelta(days=1)

        response = api_client.post(
            "/api/v1/bookings/",
            {"office_code": "NYC", "date": monday.isoformat()},
            **auth_headers,
        )
        assert response.status_code == 201
        assert response.data["success"] is True

    def test_create_booking_weekend_fails(self, api_client, office, auth_headers):
        from datetime import date, timedelta
        saturday = date.today()
        while saturday.weekday() != 5:
            saturday += timedelta(days=1)

        response = api_client.post(
            "/api/v1/bookings/",
            {"office_code": "NYC", "date": saturday.isoformat()},
            **auth_headers,
        )
        assert response.status_code == 400

    def test_list_my_bookings(self, api_client, auth_headers):
        response = api_client.get("/api/v1/bookings/", **auth_headers)
        assert response.status_code == 200

    def test_health_check(self, api_client):
        response = api_client.get("/api/v1/health/")
        assert response.status_code == 200
        assert response.data["status"] == "ok"
