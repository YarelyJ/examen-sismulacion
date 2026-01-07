from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EmailAnalysisViewSet, ModelMetricsViewSet, health_check

router = DefaultRouter()
router.register(r'emails', EmailAnalysisViewSet, basename='email')
router.register(r'metrics', ModelMetricsViewSet, basename='metrics')

urlpatterns = [
    path('', include(router.urls)),
    path('health/', health_check, name='health-check'),
]
