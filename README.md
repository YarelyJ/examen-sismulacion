# Detector de Spam con Machine Learning

Sistema completo de detección de spam utilizando Machine Learning con backend Django y frontend React/Next.js.

## Características

- Subida de archivos de correo electrónico (.txt, .eml)
- Análisis en tiempo real usando algoritmos de ML
- Dashboard de métricas con visualizaciones
- Historial completo de análisis
- Interfaz moderna y responsive
- API RESTful completa

## Estructura del Proyecto

```
.
├── backend/                 # Django API
│   ├── spam_detector/      # Configuración Django
│   ├── api/                # Aplicación API
│   ├── ml_models/          # Modelos ML entrenados
│   └── requirements.txt    # Dependencias Python
├── app/                    # Frontend Next.js
├── components/             # Componentes React
└── lib/                    # Utilidades y API client
```

## Instalación

### Backend (Django)

1. Navegar al directorio backend:
```bash
cd backend
```

2. Crear entorno virtual:
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

3. Instalar dependencias:
```bash
pip install -r requirements.txt
```

4. Ejecutar migraciones:
```bash
python manage.py makemigrations
python manage.py migrate
```

5. Iniciar servidor:
```bash
python manage.py runserver
```

El backend estará disponible en `http://localhost:8000`

### Frontend (Next.js)

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.local.example .env.local
```

3. Iniciar servidor de desarrollo:
```bash
npm run dev
```

El frontend estará disponible en `http://localhost:3000`

## Uso

1. Accede a la aplicación en `http://localhost:3000`
2. En la pestaña "Detector", sube un archivo de correo (.txt o .eml)
3. El sistema analizará el contenido y mostrará si es spam o legítimo
4. Consulta las métricas del modelo en la pestaña "Métricas"
5. Revisa el historial completo en la pestaña "Historial"

## API Endpoints

- `POST /api/emails/upload/` - Subir archivo para análisis
- `GET /api/emails/` - Listar análisis
- `GET /api/emails/statistics/` - Estadísticas generales
- `GET /api/metrics/latest/` - Métricas más recientes
- `GET /api/health/` - Health check

## Tecnologías

### Backend
- Django 5.0
- Django REST Framework
- scikit-learn
- NumPy

### Frontend
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Recharts
- shadcn/ui

## Modelo de Machine Learning

El sistema utiliza un clasificador Naive Bayes con vectorización TF-IDF para detectar spam. El modelo se entrena con datos del dataset NSL-KDD y puede ser actualizado con nuevos datos.

## Métricas del Modelo

- **Accuracy**: Precisión general del modelo
- **Precision**: Proporción de predicciones positivas correctas
- **Recall**: Proporción de casos positivos identificados
- **F1-Score**: Media armónica entre precisión y recall

## Licencia

MIT
