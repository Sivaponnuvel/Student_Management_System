from django.db import models
from accounts.models import Register

# Create your models here.

class Department(models.Model):
    name = models.CharField(max_length=100)
    section = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class StudentDepartment(models.Model):
    student = models.OneToOneField(Register, on_delete=models.CASCADE)
    department = models.ForeignKey(Department, on_delete=models.CASCADE)