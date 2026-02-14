from django.core.management.base import BaseCommand
from accounts.models import User


class Command(BaseCommand):
    help = "Create a default admin user"

    def handle(self, *args, **kwargs):
        email = "admin@irail.com"
        mobile = "8707274031"
        password = "password123"

        if not User.objects.filter(email=email).exists():
            User.objects.create_superuser(email=email, mobile=mobile, password=password)
            self.stdout.write(self.style.SUCCESS(f"Admin created: {email} / {password}"))
        else:
            self.stdout.write(self.style.WARNING("Default admin already exists"))
