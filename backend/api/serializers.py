from rest_framework import serializers
from .models import EmailAnalysis, ModelMetrics


class EmailAnalysisSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmailAnalysis
        fields = ['id', 'filename', 'upload_date', 'is_spam', 'confidence', 'file_content']
        read_only_fields = ['id', 'upload_date']


class ModelMetricsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ModelMetrics
        fields = '__all__'
        read_only_fields = ['id', 'timestamp']


class EmailUploadSerializer(serializers.Serializer):
    file = serializers.FileField()
