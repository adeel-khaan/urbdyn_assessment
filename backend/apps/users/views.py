from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from config.mixins import AuthenticatedMixin
from .serializers import SetLocationSerializer, UserSerializer
from . import services


class SetLocationView(AuthenticatedMixin, APIView):
    def post(self, request):
        serializer = SetLocationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        office = serializer.validated_data["office_code"]
        user = services.set_user_location(request.lunchbuddy_user, office)
        return Response(
            {"success": True, "data": UserSerializer(user).data},
            status=status.HTTP_200_OK,
        )


class MeView(AuthenticatedMixin, APIView):
    def get(self, request):
        return Response(
            {"success": True, "data": UserSerializer(request.lunchbuddy_user).data},
            status=status.HTTP_200_OK,
        )
