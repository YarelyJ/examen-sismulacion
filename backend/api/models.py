from django.db import models
from django.utils import timezone


class EmailAnalysis(models.Model):
    """Modelo para almacenar análisis de correos"""
    filename = models.CharField(max_length=255)
    upload_date = models.DateTimeField(default=timezone.now)
    is_spam = models.BooleanField(default=False)
    confidence = models.FloatField(default=0.0)
    file_content = models.TextField(blank=True)
    
    class Meta:
        ordering = ['-upload_date']
        verbose_name = 'Análisis de Email'
        verbose_name_plural = 'Análisis de Emails'
    
    def __str__(self):
        return f"{self.filename} - {'SPAM' if self.is_spam else 'LEGÍTIMO'}"


class ModelMetrics(models.Model):
    """Modelo para almacenar métricas del modelo"""
    timestamp = models.DateTimeField(default=timezone.now)
    accuracy = models.FloatField(default=0.0)
    precision = models.FloatField(default=0.0)
    recall = models.FloatField(default=0.0)
    f1_score = models.FloatField(default=0.0)
    total_predictions = models.IntegerField(default=0)
    spam_detected = models.IntegerField(default=0)
    legitimate_detected = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['-timestamp']
        verbose_name = 'Métrica del Modelo'
        verbose_name_plural = 'Métricas del Modelo'
    
    def __str__(self):
        return f"Métricas - {self.timestamp.strftime('%Y-%m-%d %H:%M')}"
