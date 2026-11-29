from django.urls import path
from .views import department, student_department

urlpatterns = [
    path("", department, name="department"),
    path("student/department/", student_department, name="student_department"),
]