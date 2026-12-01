#!/usr/bin/env python3
import uvicorn

if __name__ == "__main__":
    print("=" * 60)
    print("Starting Sakata Backend Server")
    print("=" * 60)
    print("\nDefault Admin Credentials:")
    print("  Email: admin@sakata.com")
    print("  Password: admin123")
    print("\nAPI Documentation: http://localhost:8000/docs")
    print("Health Check: http://localhost:8000/healthz")
    print("=" * 60)
    print()
    
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
