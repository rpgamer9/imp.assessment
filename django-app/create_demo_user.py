import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from django.contrib.auth.models import User

# Create demo user if not exists
if not User.objects.filter(username='demo').exists():
    User.objects.create_user('demo', 'demo@example.com', 'password123')
    print("Demo user created: demo / password123")
else:
    print("Demo user already exists")