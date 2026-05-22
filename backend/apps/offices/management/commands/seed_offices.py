from django.core.management.base import BaseCommand
from apps.offices.models import Office


OFFICES = [
    {"code": "NYC", "name": "New York HQ", "city": "New York", "country": "USA"},
    {"code": "LAX", "name": "Los Angeles Office", "city": "Los Angeles", "country": "USA"},
    {"code": "CHI", "name": "Chicago Office", "city": "Chicago", "country": "USA"},
    {"code": "LDN", "name": "London Office", "city": "London", "country": "UK"},
    {"code": "PAR", "name": "Paris Office", "city": "Paris", "country": "France"},
    {"code": "BER", "name": "Berlin Office", "city": "Berlin", "country": "Germany"},
    {"code": "TKY", "name": "Tokyo Office", "city": "Tokyo", "country": "Japan"},
    {"code": "SYD", "name": "Sydney Office", "city": "Sydney", "country": "Australia"},
    {"code": "TOR", "name": "Toronto Office", "city": "Toronto", "country": "Canada"},
    {"code": "SFO", "name": "San Francisco Office", "city": "San Francisco", "country": "USA"},
]


class Command(BaseCommand):
    help = "Seed office data"

    def handle(self, *args, **options):
        created = 0
        for data in OFFICES:
            _, was_created = Office.objects.get_or_create(code=data["code"], defaults=data)
            if was_created:
                created += 1

        self.stdout.write(self.style.SUCCESS(f"Seeded {created} new offices. Total: {Office.objects.count()}"))
