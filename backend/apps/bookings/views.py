from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from config.mixins import AuthenticatedMixin
from .serializers import CreateBookingSerializer, LunchBookingSerializer
from . import services


class BookingListCreateView(AuthenticatedMixin, APIView):
    def get(self, request):
        bookings = services.get_user_bookings(request.lunchbuddy_user)
        serializer = LunchBookingSerializer(bookings, many=True)
        return Response({"success": True, "data": serializer.data}, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = CreateBookingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        office = serializer.validated_data["office_code"]
        booking_date = serializer.validated_data["date"]
        booking = services.create_booking(request.lunchbuddy_user, office, booking_date)
        return Response(
            {"success": True, "data": LunchBookingSerializer(booking).data},
            status=status.HTTP_201_CREATED,
        )


class BookingDetailView(AuthenticatedMixin, APIView):
    def delete(self, request, pk):
        booking = services.cancel_booking(pk, request.lunchbuddy_user)
        return Response(
            {"success": True, "data": LunchBookingSerializer(booking).data},
            status=status.HTTP_200_OK,
        )
