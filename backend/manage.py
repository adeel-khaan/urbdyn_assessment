import os
import django
from django.core.management import execute_from_command_line

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings.development")


def main():
    execute_from_command_line(["manage.py"] + __import__("sys").argv[1:])


if __name__ == "__main__":
    main()
