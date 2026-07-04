from django.urls import path
from . import views

app_name = 'core'  # اسم اپ برای استفاده در قالب‌ها

urlpatterns = [
    path('', views.index, name='index'),
    path('projects/', views.projects, name='projects'),
    path('notes/', views.notes, name='notes'),
]