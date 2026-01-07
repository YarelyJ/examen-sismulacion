# Spam Detector API - Django Backend

## Instalación

1. Crear entorno virtual:
```bash
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
```

2. Instalar dependencias:
```bash
pip install -r requirements.txt
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

4. Ejecutar migraciones:
```bash
python manage.py makemigrations
python manage.py migrate
```

5. Crear superusuario (opcional):
```bash
python manage.py createsuperuser
```

6. Iniciar servidor:
```bash
python manage.py runserver
```

## Endpoints API

- `GET /api/health/` - Health check
- `POST /api/emails/upload/` - Subir archivo de email para análisis
- `GET /api/emails/` - Listar todos los análisis
- `GET /api/emails/statistics/` - Estadísticas generales
- `GET /api/metrics/latest/` - Métricas más recientes del modelo
- `GET /api/metrics/` - Historial de métricas

## Uso

### Subir archivo para análisis:
```bash
curl -X POST http://localhost:8000/api/emails/upload/ \
  -F "file=@email.txt"
```

La API analizará el contenido y retornará si es spam o no, junto con el nivel de confianza.
