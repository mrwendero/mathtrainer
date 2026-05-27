from django.contrib import admin
from .models import User, Grade, Topic, StudentProgress

admin.site.register(User)
admin.site.register(Grade)
admin.site.register(Topic)
admin.site.register(StudentProgress)
