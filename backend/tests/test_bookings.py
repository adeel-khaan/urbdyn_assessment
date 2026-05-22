import pytest
from datetime import date, timedelta
from apps.offices.models import Office
from apps.users.models import User
from apps.bookings.models import LunchBooking
from apps.bookings.services import create_booking, cancel_booking, get_user_bookings


@pytest.fixture
def office(db):
    return Office.objects.create(code="TST", name="Test Office", city="Testville", country="Testland")


@pytest.fixture
def user_a(db, office):
    return User.objects.create(username="alice", email="alice@example.com", office=office)


@pytest.fixture
def user_b(db, office):
    return User.objects.create(username="bob", email="bob@example.com", office=office)


@pytest.fixture
def user_c(db, office):
    return User.objects.create(username="carol", email="carol@example.com", office=office)


def next_monday():
    today = date.today()
    days_ahead = 0 - today.weekday()
    if days_ahead <= 0:
        days_ahead += 7
    return today + timedelta(days=days_ahead)


class TestCreateBooking:
    def test_creates_booking_successfully(self, user_a, user_b, office):
        booking = create_booking(user_a, office, next_monday())
        assert booking.id is not None
        assert booking.requester == user_a
        assert booking.buddy == user_b
        assert booking.status == LunchBooking.Status.ACTIVE

    def test_raises_if_no_available_buddy(self, db, office):
        user = User.objects.create(username="solo", email="solo@example.com", office=office)
        from rest_framework.exceptions import ValidationError
        with pytest.raises(ValidationError):
            create_booking(user, office, next_monday())

    def test_raises_on_duplicate_booking(self, user_a, user_b, office):
        monday = next_monday()
        create_booking(user_a, office, monday)
        from rest_framework.exceptions import ValidationError
        with pytest.raises(ValidationError):
            create_booking(user_a, office, monday)

    def test_buddy_not_matched_twice_same_day(self, db, office):
        users = [
            User.objects.create(username=f"user{i}", email=f"user{i}@example.com", office=office)
            for i in range(3)
        ]
        monday = next_monday()
        b1 = create_booking(users[0], office, monday)
        buddy_id = b1.buddy_id
        second_requester = next(u for u in users if u.id != users[0].id and u.id != buddy_id)
        from rest_framework.exceptions import ValidationError
        with pytest.raises(ValidationError):
            create_booking(second_requester, office, monday)


class TestCancelBooking:
    def test_cancel_as_requester(self, user_a, user_b, office):
        booking = create_booking(user_a, office, next_monday())
        cancelled = cancel_booking(booking.id, user_a)
        assert cancelled.status == LunchBooking.Status.CANCELLED

    def test_cancel_as_buddy(self, user_a, user_b, office):
        booking = create_booking(user_a, office, next_monday())
        cancelled = cancel_booking(booking.id, user_b)
        assert cancelled.status == LunchBooking.Status.CANCELLED

    def test_cancel_idempotent(self, user_a, user_b, office):
        booking = create_booking(user_a, office, next_monday())
        cancel_booking(booking.id, user_a)
        result = cancel_booking(booking.id, user_a)
        assert result.status == LunchBooking.Status.CANCELLED

    def test_cancel_unauthorized(self, db, user_a, user_b, office):
        booking = create_booking(user_a, office, next_monday())
        outsider = User.objects.create(username="outsider", email="out@example.com", office=office)
        from rest_framework.exceptions import ValidationError
        with pytest.raises(ValidationError):
            cancel_booking(booking.id, outsider)


class TestGetUserBookings:
    def test_returns_bookings_for_user(self, user_a, user_b, office):
        booking = create_booking(user_a, office, next_monday())
        bookings = list(get_user_bookings(user_a))
        assert booking in bookings

    def test_returns_bookings_as_buddy(self, user_a, user_b, office):
        booking = create_booking(user_a, office, next_monday())
        bookings = list(get_user_bookings(user_b))
        assert booking in bookings
