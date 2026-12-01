#!/bin/bash

echo "Starting Sakata Backend Server..."
echo "=================================="
echo ""
echo "Default Admin Credentials:"
echo "Email: admin@sakata.com"
echo "Password: admin123"
echo ""
echo "API will be available at: http://localhost:8000"
echo "API Documentation: http://localhost:8000/docs"
echo ""

cd "$(dirname "$0")"
poetry run fastapi dev app/main.py --host 0.0.0.0 --port 8000
