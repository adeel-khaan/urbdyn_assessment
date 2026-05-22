import pytest
from datetime import date, timedelta
from rest_framework.exceptions import ValidationError
from apps.bookings.serializers import CreateBookingSerializer
from apps.offices.models import Office


@pytest.fixture
def office(db):
    return Office.objects.create(code="TST", name="Test", city="City", country="Country")


@pytest.mark.django_db
class TestCreateBookingSerializer:
    def test_valid_weekday(self, office):
        monday = date.today()
        while monday.weekday() != 0:
            monday += timedelta(days=1)
        s = CreateBookingSerializer(data={"office_code": "TST", "date": monday.isoformat()})
        assert s.is_valid()

    def test_past_date_invalid(self, office):
        yesterday = date.today() - timedelta(days=1)
        s = CreateBookingSerializer(data={"office_code": "TST", "date": yesterday.isoformat()})
        assert not s.is_valid()
        assert "date" in s.errors

    def test_saturday_invalid(self, office):
        saturday = date.today()
        while saturday.weekday() != 5:
            saturday += timedelta(days=1)
        s = CreateBookingSerializer(data={"office_code": "TST", "date": saturday.isoformat()})
        assert not s.is_valid()
        assert "date" in s.errors

    def test_sunday_invalid(self, office):
        sunday = date.today()
        while sunday.weekday() != 6:
            sunday += timedelta(days=1)
        s = CreateBookingSerializer(data={"office_code": "TST", "date": sunday.isoformat()})
        assert not s.is_valid()
        assert "date" in s.errors

    def test_invalid_office_code(self):
        monday = date.today()
        while monday.weekday() != 0:
            monday += timedelta(days=1)
        s = CreateBookingSerializer(data={"office_code": "FAKE", "date": monday.isoformat()})
        assert not s.is_valid()
        assert "office_code" in s.errors
