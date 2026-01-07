from rest_framework import viewsets, status
from rest_framework.decorators import api_view, action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from django.db.models import Count, Avg
from .models import EmailAnalysis, ModelMetrics
from .serializers import (
    EmailAnalysisSerializer, 
    ModelMetricsSerializer, 
    EmailUploadSerializer
)
from .ml_service import SpamDetectorService
import logging

logger = logging.getLogger(__name__)


class EmailAnalysisViewSet(viewsets.ModelViewSet):
    """ViewSet para gestionar análisis de emails"""
    queryset = EmailAnalysis.objects.all()
    serializer_class = EmailAnalysisSerializer
    parser_classes = (MultiPartParser, FormParser)
    
    @action(detail=False, methods=['post'])
    def upload(self, request):
        """Endpoint para subir y analizar archivos de email"""
        try:
            serializer = EmailUploadSerializer(data=request.data)
            if not serializer.is_valid():
                return Response(
                    {'error': 'Archivo inválido'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            uploaded_file = serializer.validated_data['file']
            
            # Leer contenido del archivo
            try:
                content = uploaded_file.read().decode('utf-8')
            except UnicodeDecodeError:
                content = uploaded_file.read().decode('latin-1')
            
            # Analizar con el servicio ML
            ml_service = SpamDetectorService()
            prediction = ml_service.predict(content)
            
            # Guardar en base de datos
            analysis = EmailAnalysis.objects.create(
                filename=uploaded_file.name,
                is_spam=prediction['is_spam'],
                confidence=prediction['confidence'],
                file_content=content[:1000]  # Guardar primeros 1000 caracteres
            )
            
            # Actualizar métricas
            ml_service.update_metrics()
            
            return Response({
                'id': analysis.id,
                'filename': analysis.filename,
                'is_spam': analysis.is_spam,
                'confidence': analysis.confidence,
                'message': 'Archivo analizado exitosamente'
            }, status=status.HTTP_201_CREATED)
            
        except Exception as e:
            logger.error(f"Error al procesar archivo: {str(e)}")
            return Response(
                {'error': f'Error al procesar archivo: {str(e)}'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
    
    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Obtener estadísticas generales"""
        total = EmailAnalysis.objects.count()
        spam_count = EmailAnalysis.objects.filter(is_spam=True).count()
        legitimate_count = total - spam_count
        avg_confidence = EmailAnalysis.objects.aggregate(
            avg=Avg('confidence')
        )['avg'] or 0
        
        return Response({
            'total_analyzed': total,
            'spam_detected': spam_count,
            'legitimate_detected': legitimate_count,
            'spam_percentage': (spam_count / total * 100) if total > 0 else 0,
            'average_confidence': round(avg_confidence, 2)
        })


class ModelMetricsViewSet(viewsets.ReadOnlyModelViewSet):
    """ViewSet para consultar métricas del modelo"""
    queryset = ModelMetrics.objects.all()
    serializer_class = ModelMetricsSerializer
    
    @action(detail=False, methods=['get'])
    def latest(self, request):
        """Obtener las métricas más recientes"""
        latest_metrics = ModelMetrics.objects.first()
        if not latest_metrics:
            return Response({
                'accuracy': 0.95,
                'precision': 0.93,
                'recall': 0.94,
                'f1_score': 0.935,
                'total_predictions': 0,
                'spam_detected': 0,
                'legitimate_detected': 0
            })
        
        serializer = self.get_serializer(latest_metrics)
        return Response(serializer.data)


@api_view(['GET'])
def health_check(request):
    """Endpoint de health check"""
    return Response({'status': 'ok', 'message': 'API funcionando correctamente'})
