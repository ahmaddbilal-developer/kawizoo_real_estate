import os
import django
import sys

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from django.contrib.auth.models import User

def reset_admin():
    try:
        User.objects.filter(username='admin').delete()
        print("Deleted existing admin user(s)")
        
        admin = User.objects.create_superuser(
            username='admin',
            email='admin@kawizo.com',
            password='KawizoAdmin2025!'
        )
        print("\nAdmin user created successfully!")
        print("\n" + "="*50)
        print("ADMIN CREDENTIALS")
        print("="*50)
        print("Username: admin")
        print("Password: KawizoAdmin2025!")
        print("="*50)
        print("\nAccess admin panel at: http://localhost:8000/admin/")
        return True
    except Exception as e:
        print(f"Failed to create admin: {e}")
        return False

if __name__ == '__main__':
    print("Resetting admin user...")
    if reset_admin():
        sys.exit(0)
    else:
        sys.exit(1)
