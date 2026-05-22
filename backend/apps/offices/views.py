from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Office
from .serializers import OfficeSerializer


class OfficeListView(APIView):
    def get(self, request):
        offices = Office.objects.filter(is_active=True)
        serializer = OfficeSerializer(offices, many=True)
        return Response({"success": True, "data": serializer.data}, status=status.HTTP_200_OK)
