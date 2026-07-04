from django.shortcuts import render
from .models import Project, StudyNote

def index(request):
    # فقط ۳ تا از آخرین پروژه‌ها رو در صفحه اصلی نشون بده
    latest_projects = Project.objects.all().order_by('-created_at')[:3]
    return render(request, 'core/index.html', {'projects': latest_projects})

def projects(request):
    # همه پروژه‌ها رو نشون بده
    all_projects = Project.objects.all().order_by('-created_at')
    return render(request, 'core/projects.html', {'projects': all_projects})

def notes(request):
    # همه یادداشت‌ها رو نشون بده
    all_notes = StudyNote.objects.all().order_by('-created_at')
    return render(request, 'core/notes.html', {'notes': all_notes})

def index(request):
    latest_projects = Project.objects.all().order_by('-created_at')[:3]
    return render(request, 'core/index.html', {'projects': latest_projects})