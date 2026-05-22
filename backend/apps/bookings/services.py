import random
import logging
from datetime import date
from django.db import transaction
from django.db.models import Q
from rest_framework.exceptions import ValidationError, NotFound
from apps.users.models import User
from .models import LunchBooking

logger = logging.getLogger(__name__)


def _get_booked_user_ids_on_date(booking_date: date) -> set:
    bookings = LunchBooking.objects.filter(date=booking_date, status=LunchBooking.Status.ACTIVE)
    booked_ids = set()
    for b in bookings:
        booked_ids.add(b.requester_id)
        booked_ids.add(b.buddy_id)
    return booked_ids


@transaction.atomic
def create_booking(requester: User, office, booking_date: date) -> LunchBooking:
    if not requester.office:
        raise ValidationError("You must set your office location before requesting a lunch.")

    existing = LunchBooking.objects.filter(
        date=booking_date,
        status=LunchBooking.Status.ACTIVE,
    ).filter(Q(requester=requester) | Q(buddy=requester))

    if existing.exists():
        raise ValidationError("You already have an active booking for this date.")

    booked_ids = _get_booked_user_ids_on_date(booking_date)
    booked_ids.add(requester.id)

    eligible_buddies = list(
        User.objects.filter(office=office).exclude(id__in=booked_ids)
    )

    if not eligible_buddies:
        raise ValidationError(
            "No available lunch buddies found in this office for the selected date. Try a different date or office."
        )

    buddy = random.choice(eligible_buddies)

    booking = LunchBooking.objects.create(
        requester=requester,
        buddy=buddy,
        office=office,
        date=booking_date,
    )

    logger.info(
        "Booking created",
        extra={"booking_id": booking.id, "requester": requester.username, "buddy": buddy.username, "date": str(booking_date)},
    )

    return booking


def get_user_bookings(user: User):
    return LunchBooking.objects.filter(
        Q(requester=user) | Q(buddy=user)
    ).select_related("requester", "buddy", "office")


def cancel_booking(booking_id: int, user: User) -> LunchBooking:
    try:
        booking = LunchBooking.objects.get(id=booking_id)
    except LunchBooking.DoesNotExist:
        raise NotFound("Booking not found.")

    if booking.requester_id != user.id and booking.buddy_id != user.id:
        raise ValidationError("You do not have permission to cancel this booking.")

    if booking.status == LunchBooking.Status.CANCELLED:
        return booking

    booking.status = LunchBooking.Status.CANCELLED
    booking.save(update_fields=["status", "updated_at"])

    logger.info("Booking cancelled", extra={"booking_id": booking.id, "cancelled_by": user.username})

    return booking
