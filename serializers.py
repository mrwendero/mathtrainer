from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'role', 'group')

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    password2 = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ('username', 'password', 'password2', 'role', 'group')

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Пароли не совпадают"})
        role = attrs.get('role')
        group = attrs.get('group')
        if role == 'student' and not group:
            raise serializers.ValidationError({"group": "Ученик должен указать группу"})
        if role == 'teacher' and group:
            attrs['group'] = None  
        return attrs

    def create(self, validated_data):
        validated_data.pop('password2')
        group = validated_data.pop('group', None)
        user = User.objects.create_user(**validated_data)
        if validated_data['role'] == 'student':
            user.group = group
            user.save()
        return user
from .models import Grade, Topic, StudentProgress



class TopicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Topic
        fields = ('id', 'name', 'order')
class GradeSerializer(serializers.ModelSerializer):
    topics = TopicSerializer(many=True, read_only=True)

    class Meta:
        model = Grade
        fields = ('id', 'number', 'topics')

class StudentProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentProgress
        fields = ('topic', 'completed', 'score')