
from django.db import models

class Project(models.Model):
    title = models.CharField(max_length=200, verbose_name="عنوان پروژه")
    description = models.TextField(verbose_name="توضیحات")
    github_link = models.URLField(blank=True, null=True, verbose_name="لینک گیت‌هاب")
    image = models.ImageField(upload_to='projects/', blank=True, null=True, verbose_name="تصویر")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="تاریخ ساخت")

    def str(self):
        return self.title

    class Meta:
        verbose_name = "پروژه"
        verbose_name_plural = "پروژه‌ها"


class StudyNote(models.Model):
    title = models.CharField(max_length=200, verbose_name="عنوان یادداشت")
    summary = models.TextField(verbose_name="خلاصه مطلب")
    course_name = models.CharField(max_length=100, verbose_name="نام درس")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="تاریخ ثبت")

    def str(self):
        return self.title

    class Meta:
        verbose_name = "یادداشت درسی"
        verbose_name_plural = "یادداشت‌های درسی"