from django.db import models
from apps.users.models import User
from apps.offices.models import Office


class LunchBooking(models.Model):
    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        CANCELLED = "cancelled", "Cancelled"

    requester = models.ForeignKey(User, on_delete=models.CASCADE, related_name="bookings_as_requester")
    buddy = models.ForeignKey(User, on_delete=models.CASCADE, related_name="bookings_as_buddy")
    office = models.ForeignKey(Office, on_delete=models.CASCADE, related_name="bookings")
    date = models.DateField()
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.ACTIVE)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-date"]
        indexes = [
            models.Index(fields=["requester", "date", "status"]),
            models.Index(fields=["buddy", "date", "status"]),
            models.Index(fields=["date"]),
        ]
        constraints = [
            models.UniqueConstraint(
                fields=["requester", "date"],
                condition=models.Q(status="active"),
                name="unique_active_booking_per_requester_per_day",
            ),
            models.UniqueConstraint(
                fields=["buddy", "date"],
                condition=models.Q(status="active"),
                name="unique_active_booking_per_buddy_per_day",
            ),
        ]

    def __str__(self):
        return f"{self.requester} <-> {self.buddy} on {self.date}"
