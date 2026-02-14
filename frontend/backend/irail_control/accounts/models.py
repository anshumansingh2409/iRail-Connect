# accounts/models.py
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager
from django.db import models
from django.utils import timezone


# User roles
ROLE_CHOICES = (
    ('ADMIN', 'Admin'),
    ('HQ', 'Headquarter'),
    ('CONTROLLER', 'Train Controller'),
    ('STATION_MASTER', 'Station Master'),
)


class UserManager(BaseUserManager):
    """Custom user manager to handle user creation."""

    def create_user(self, email, mobile, role, password=None, **extra_fields):
        if not email:
            raise ValueError("Users must have an email address")
        if not mobile:
            raise ValueError("Users must have a mobile number")

        email = self.normalize_email(email)
        user = self.model(email=email, mobile=mobile, role=role, **extra_fields)
        user.set_password(password)   # hashes password
        user.save(using=self._db)
        return user

    def create_superuser(self, email, mobile, password=None, **extra_fields):
        """For Django admin superuser"""
        extra_fields.setdefault("role", "ADMIN")
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)

        return self.create_user(email, mobile, role="ADMIN", password=password, **extra_fields)


class User(AbstractBaseUser, PermissionsMixin):
    """Custom user model with roles and OTP fields"""

    user_id = models.CharField(max_length=20, unique=True, blank=True)  # auto-generated ID like ADMIN-001
    email = models.EmailField(unique=True)
    mobile = models.CharField(max_length=15, unique=True)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default="STATION_MASTER")

    # security fields
    otp = models.CharField(max_length=6, blank=True, null=True)  # for MFA
    otp_created_at = models.DateTimeField(blank=True, null=True)

    # Django built-in fields
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)  # for admin site
    date_joined = models.DateTimeField(default=timezone.now)

    objects = UserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["mobile"]

    def save(self, *args, **kwargs):
        """Auto-generate user_id like ADMIN-001, HQ-NR-002"""
        if not self.user_id:
            prefix = self.role[:3].upper()
            count = User.objects.filter(role=self.role).count() + 1
            self.user_id = f"{prefix}-{count:03d}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user_id} - {self.email}"
