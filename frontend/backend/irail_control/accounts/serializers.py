from rest_framework import serializers
from .models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["user_id", "email", "mobile", "role", "is_active", "date_joined"]
        read_only_fields = ["user_id", "date_joined"]


class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["email", "mobile", "role", "password"]

    def create(self, validated_data):
        user = User.objects.create_user(
            email=validated_data["email"],
            mobile=validated_data["mobile"],
            role=validated_data["role"],
            password=validated_data["password"],
        )
        return user
