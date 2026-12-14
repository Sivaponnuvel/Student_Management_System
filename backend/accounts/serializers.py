from rest_framework import serializers
from .models import Register, TeacherRegister

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = Register
        fields = "__all__"

class TeacherRegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeacherRegister
        fields = "__all__"

class StudentListSerializer(serializers.ModelSerializer):

    department = serializers.SerializerMethodField()

    class Meta:
        model = Register
        fields = ["id", "fullname", "username", "email", "department"]

    def get_department(self, obj):
        try:
            return obj.studentdepartment.department.name
        except Register.studentdepartment.RelatedObjectDoesNotExist:
            return "Not Assigned"