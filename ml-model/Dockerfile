# Dockerfile for Python ML Model

FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Train the model on startup
RUN python model.py

EXPOSE 5001

CMD ["python", "app.py"]
