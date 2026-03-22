from django.db import models

class Property(models.Model):
    STATUS_CHOICES = [
        ('For Sale', 'For Sale'),
        ('For Rent', 'For Rent'),
        ('Sold', 'Sold'),
    ]

    title = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=12, decimal_places=0)
    beds = models.IntegerField()
    baths = models.IntegerField()
    sqft = models.IntegerField()
    image = models.ImageField(upload_to='properties/')
    type = models.CharField(max_length=100)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='For Sale')
    description = models.TextField()
    featured = models.BooleanField(default=False)
    year_built = models.IntegerField(null=True, blank=True)
    parking = models.IntegerField(default=0)
    amenities = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

    class Meta:
        verbose_name_plural = "Properties"

class Agent(models.Model):
    name = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    specialization = models.CharField(max_length=100)
    image = models.ImageField(upload_to='agents/')
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    properties_count = models.IntegerField(default=0)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=5.0)
    bio = models.TextField()

    def __str__(self):
        return self.name

class BlogPost(models.Model):
    title = models.CharField(max_length=200)
    excerpt = models.TextField()
    image = models.ImageField(upload_to='blog/')
    author = models.CharField(max_length=100)
    author_image = models.ImageField(upload_to='authors/', null=True, blank=True)
    date = models.DateField()
    read_time = models.CharField(max_length=20)
    category = models.CharField(max_length=50)
    tags = models.JSONField(default=list, blank=True)
    content = models.TextField()

    def __str__(self):
        return self.title

class UserProfile(models.Model):
    from django.contrib.auth.models import User
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s profile"

class Favorite(models.Model):
    from django.contrib.auth.models import User
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='favorites')
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='favorited_by')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'property')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username} - {self.property.title}"
