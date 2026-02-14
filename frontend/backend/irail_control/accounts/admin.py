from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ("user_id", "email", "mobile", "role", "is_active", "is_staff")
    search_fields = ("email", "mobile", "user_id")
    ordering = ("email",)

    fieldsets = (
        (None, {"fields": ("email", "mobile", "password", "role", "user_id")}),
        ("Permissions", {"fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions")}),
        ("Important dates", {"fields": ("last_login",)}),
    )

    add_fieldsets = (
        (None, {
            "classes": ("wide",),
            "fields": ("email", "mobile", "password1", "password2", "role", "is_active", "is_staff"),
        }),
    )


admin.site.register(User, CustomUserAdmin)
