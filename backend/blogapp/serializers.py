from .models import BlogModel,Comment
from django.contrib.auth.models import User
from rest_framework import serializers

class CommentSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Comment
        fields = ['id', 'blog', 'user', 'username', 'content', 'created_at']
        read_only_fields = ['user', 'blog']

class BlogSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="author.username", read_only=True)
    first_name = serializers.CharField(source="author.first_name", read_only=True)
    last_name = serializers.CharField(source="author.last_name", read_only=True)
    comments = CommentSerializer(many=True, read_only=True)

    class Meta:
        model = BlogModel
        fields = [
            "id",
            "title",
            "subtitle",
            "image",
            "content",
            "created_at",
            "updated_at",
            "username",
            "first_name",
            "last_name", 
            "comments",
        ]


class RegisterSerializer(serializers.ModelSerializer):
    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "password", "confirm_password"]
        extra_kwargs = {
            "password": {"write_only": True}
        }

    def validate(self, attrs):
        if attrs["password"] != attrs["confirm_password"]:
            raise serializers.ValidationError(
                {"confirm_password": "Passwords do not match."}
            )
        return attrs

    def create(self, validated_data):
        # Don't save confirm password
        validated_data.pop("confirm_password")
        return User.objects.create_user(**validated_data)


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField()


class LogoutSerializer(serializers.Serializer):
    refresh = serializers.CharField()


                  