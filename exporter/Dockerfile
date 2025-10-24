FROM python:3.11-slim

RUN pip install prometheus_client PyMySQL paramiko

WORKDIR /app
COPY exporter.py /app/exporter.py
COPY ssh_collector.py /app/ssh_collector.py
COPY scripts /scripts
CMD ["python", "exporter.py"]
