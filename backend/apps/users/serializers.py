from rest_framework import serializers
from rest_framework.exceptions import ValidationError
from apps.offices.models import Office
from apps.offices.serializers import OfficeSerializer
from .models import User


class UserSerializer(serializers.ModelSerializer):
    office = OfficeSerializer(read_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "email", "office", "created_at", "updated_at"]


class SetLocationSerializer(serializers.Serializer):
    office_code = serializers.CharField(max_length=20)

    def validate_office_code(self, value):
        try:
            return Office.objects.get(code=value.upper(), is_active=True)
        except Office.DoesNotExist:
            raise ValidationError(f"Office code '{value}' is not valid.")
