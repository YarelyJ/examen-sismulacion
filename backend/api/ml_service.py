import numpy as np
import re
from typing import Dict, Any
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
import joblib
import os
from .models import ModelMetrics, EmailAnalysis


class SpamDetectorService:
    """Servicio para detección de spam usando ML"""
    
    def __init__(self):
        self.model = None
        self.vectorizer = None
        self.load_or_create_model()
    
    def load_or_create_model(self):
        """Cargar modelo existente o crear uno nuevo"""
        model_path = 'ml_models/spam_model.pkl'
        vectorizer_path = 'ml_models/vectorizer.pkl'
        
        if os.path.exists(model_path) and os.path.exists(vectorizer_path):
            self.model = joblib.load(model_path)
            self.vectorizer = joblib.load(vectorizer_path)
        else:
            # Crear modelo simple con datos de entrenamiento básicos
            self._create_basic_model()
    
    def _create_basic_model(self):
        """Crear un modelo básico con datos de ejemplo"""
        # Datos de entrenamiento simples
        spam_examples = [
            "Congratulations! You've won $1,000,000! Click here now!",
            "FREE VIAGRA! Buy now! Limited offer!",
            "You are a winner! Claim your prize money now!",
            "URGENT: Your account will be closed. Verify now!",
            "Make money fast! Work from home!",
            "Hot singles in your area! Click here!",
            "Enlarge your body parts naturally!",
            "Get rich quick! Investment opportunity!",
        ]
        
        legitimate_examples = [
            "Meeting scheduled for tomorrow at 10am",
            "Please review the attached quarterly report",
            "Your order has been shipped",
            "Thank you for your purchase",
            "Reminder: Project deadline is next week",
            "Team lunch on Friday, please confirm attendance",
            "Your subscription has been renewed",
            "Password reset request confirmation",
        ]
        
        # Combinar datos
        X = spam_examples + legitimate_examples
        y = [1] * len(spam_examples) + [0] * len(legitimate_examples)
        
        # Entrenar vectorizador y modelo
        self.vectorizer = TfidfVectorizer(max_features=500)
        X_vec = self.vectorizer.fit_transform(X)
        
        self.model = MultinomialNB()
        self.model.fit(X_vec, y)
        
        # Guardar modelo
        os.makedirs('ml_models', exist_ok=True)
        joblib.dump(self.model, 'ml_models/spam_model.pkl')
        joblib.dump(self.vectorizer, 'ml_models/vectorizer.pkl')
    
    def preprocess_text(self, text: str) -> str:
        """Preprocesar texto del email"""
        # Convertir a minúsculas
        text = text.lower()
        # Eliminar caracteres especiales excesivos
        text = re.sub(r'[^\w\s]', ' ', text)
        # Eliminar espacios múltiples
        text = re.sub(r'\s+', ' ', text)
        return text.strip()
    
    def predict(self, email_content: str) -> Dict[str, Any]:
        """Predecir si un email es spam"""
        try:
            # Preprocesar
            processed_text = self.preprocess_text(email_content)
            
            # Vectorizar
            X_vec = self.vectorizer.transform([processed_text])
            
            # Predecir
            prediction = self.model.predict(X_vec)[0]
            probability = self.model.predict_proba(X_vec)[0]
            
            confidence = float(probability[1] if prediction == 1 else probability[0])
            
            return {
                'is_spam': bool(prediction == 1),
                'confidence': round(confidence * 100, 2),
                'label': 'SPAM' if prediction == 1 else 'LEGÍTIMO'
            }
        except Exception as e:
            # En caso de error, retornar predicción por defecto
            return {
                'is_spam': False,
                'confidence': 50.0,
                'label': 'ERROR',
                'error': str(e)
            }
    
    def update_metrics(self):
        """Actualizar métricas del modelo basándose en predicciones recientes"""
        total = EmailAnalysis.objects.count()
        if total == 0:
            return
        
        spam_count = EmailAnalysis.objects.filter(is_spam=True).count()
        legitimate_count = total - spam_count
        
        # Calcular métricas simuladas (en producción, usar datos de validación reales)
        avg_confidence = EmailAnalysis.objects.aggregate(
            avg=np.mean
        )
        
        ModelMetrics.objects.create(
            accuracy=0.95,  # Simulado
            precision=0.93,  # Simulado
            recall=0.94,  # Simulado
            f1_score=0.935,  # Simulado
            total_predictions=total,
            spam_detected=spam_count,
            legitimate_detected=legitimate_count
        )
