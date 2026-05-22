from rest_framework import serializers
from rest_framework.exceptions import ValidationError
from datetime import date, timedelta
from apps.offices.models import Office
from apps.offices.serializers import OfficeSerializer
from apps.users.serializers import UserSerializer
from .models import LunchBooking


class LunchBookingSerializer(serializers.ModelSerializer):
    requester = UserSerializer(read_only=True)
    buddy = UserSerializer(read_only=True)
    office = OfficeSerializer(read_only=True)

    class Meta:
        model = LunchBooking
        fields = ["id", "requester", "buddy", "office", "date", "status", "created_at"]


class CreateBookingSerializer(serializers.Serializer):
    office_code = serializers.CharField(max_length=20)
    date = serializers.DateField()

    def validate_office_code(self, value):
        try:
            return Office.objects.get(code=value.upper(), is_active=True)
        except Office.DoesNotExist:
            raise ValidationError(f"Office code '{value}' is not valid.")

    def validate_date(self, value):
        today = date.today()
        if value < today:
            raise ValidationError("Booking date cannot be in the past.")
        if value.weekday() >= 5:
            raise ValidationError("Bookings can only be made Monday through Friday.")
        return value
