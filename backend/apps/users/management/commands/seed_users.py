from django.core.management.base import BaseCommand
from apps.offices.models import Office
from apps.users.models import User


DEMO_USERS = [
    {"username": "alice.johnson", "email": "alice.johnson@megacorp.com", "office_code": "NYC"},
    {"username": "bob.smith", "email": "bob.smith@megacorp.com", "office_code": "NYC"},
    {"username": "carol.white", "email": "carol.white@megacorp.com", "office_code": "NYC"},
    {"username": "david.lee", "email": "david.lee@megacorp.com", "office_code": "NYC"},
    {"username": "eve.martin", "email": "eve.martin@megacorp.com", "office_code": "LDN"},
    {"username": "frank.brown", "email": "frank.brown@megacorp.com", "office_code": "LDN"},
    {"username": "grace.kim", "email": "grace.kim@megacorp.com", "office_code": "LDN"},
    {"username": "henry.garcia", "email": "henry.garcia@megacorp.com", "office_code": "SFO"},
    {"username": "iris.chen", "email": "iris.chen@megacorp.com", "office_code": "SFO"},
    {"username": "jack.wilson", "email": "jack.wilson@megacorp.com", "office_code": "SFO"},
    {"username": "karen.davis", "email": "karen.davis@megacorp.com", "office_code": "LAX"},
    {"username": "liam.taylor", "email": "liam.taylor@megacorp.com", "office_code": "LAX"},
    {"username": "mia.anderson", "email": "mia.anderson@megacorp.com", "office_code": "CHI"},
    {"username": "noah.thomas", "email": "noah.thomas@megacorp.com", "office_code": "CHI"},
    {"username": "olivia.jackson", "email": "olivia.jackson@megacorp.com", "office_code": "TKY"},
    {"username": "peter.harris", "email": "peter.harris@megacorp.com", "office_code": "TKY"},
    {"username": "quinn.clark", "email": "quinn.clark@megacorp.com", "office_code": "PAR"},
    {"username": "rachel.lewis", "email": "rachel.lewis@megacorp.com", "office_code": "PAR"},
    {"username": "sam.walker", "email": "sam.walker@megacorp.com", "office_code": "BER"},
    {"username": "tara.hall", "email": "tara.hall@megacorp.com", "office_code": "BER"},
]


class Command(BaseCommand):
    help = "Seed demo users across offices"

    def handle(self, *args, **options):
        created = 0
        skipped = 0
        for data in DEMO_USERS:
            try:
                office = Office.objects.get(code=data["office_code"])
            except Office.DoesNotExist:
                self.stdout.write(self.style.WARNING(f"Office {data['office_code']} not found, skipping {data['username']}"))
                skipped += 1
                continue

            _, was_created = User.objects.get_or_create(
                username=data["username"],
                defaults={"email": data["email"], "office": office},
            )
            if was_created:
                created += 1
            else:
                skipped += 1

        self.stdout.write(self.style.SUCCESS(f"Seeded {created} new demo users. Skipped {skipped} existing."))
