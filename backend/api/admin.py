from django.contrib import admin
from .models import EmailAnalysis, ModelMetrics


@admin.register(EmailAnalysis)
class EmailAnalysisAdmin(admin.ModelAdmin):
    list_display = ['filename', 'upload_date', 'is_spam', 'confidence']
    list_filter = ['is_spam', 'upload_date']
    search_fields = ['filename', 'file_content']
    readonly_fields = ['upload_date']


@admin.register(ModelMetrics)
class ModelMetricsAdmin(admin.ModelAdmin):
    list_display = ['timestamp', 'accuracy', 'precision', 'recall', 'f1_score', 'total_predictions']
    readonly_fields = ['timestamp']
