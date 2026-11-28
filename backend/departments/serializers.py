from rest_framework import serializers
from .models import Department, StudentDepartment

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = "__all__"

class StudentDepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentDepartment
        fields = "__all__"