from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import DepartmentSerializer, StudentDepartmentSerializer
from .models import Department, StudentDepartment

# Create your views here.

@api_view(['GET'])
def department(request):
    departments = Department.objects.all()
    serializer = DepartmentSerializer(departments, many=True)

    return Response(serializer.data)

@api_view(['GET', 'POST', 'PUT'])
def student_department(request):
    if request.method == 'GET':
        student_id = request.query_params.get("student_id")

        if not student_id:
            return Response({'message': 'Student ID is required'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            student = StudentDepartment.objects.get(student_id=student_id)
        
            serializer = StudentDepartmentSerializer(student)
        
            return Response(serializer.data, status=status.HTTP_200_OK)
        
        except StudentDepartment.DoesNotExist:
            return Response({'message':'Department not selected yet'}, status=status.HTTP_404_NOT_FOUND)

    elif request.method == 'POST':
        serializer = StudentDepartmentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()

            return Response({"message": "Department selected successfully", "data":serializer.data}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    elif request.method == 'PUT':
        student_id = request.data.get('student')

        if not student_id:
            return Response({"message": "Student ID is required"}, status=status.HTTP_400_BAD_REQUEST)

        try:
            student = StudentDepartment.objects.get(student_id=student_id)

        except StudentDepartment.DoesNotExist:
            return Response({'message':'Department selection not found'}, status=status.HTTP_404_NOT_FOUND)

        serializer = StudentDepartmentSerializer(student, data=request.data, partial=True)

        if serializer.is_valid():
            serializer.save()

            return Response({"message": "Department updated successfully", "data": serializer.data}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)