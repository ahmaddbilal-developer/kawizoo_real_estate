from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    PropertyViewSet, AgentViewSet, BlogPostViewSet,
    FavoriteViewSet, register_user, get_current_user
)

router = DefaultRouter()
router.register(r'properties', PropertyViewSet)
router.register(r'agents', AgentViewSet)
router.register(r'blog-posts', BlogPostViewSet)
router.register(r'favorites', FavoriteViewSet, basename='favorite')

urlpatterns = [
    path('', include(router.urls)),
    path('auth/register/', register_user, name='register'),
    path('auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/user/', get_current_user, name='current_user'),
]
