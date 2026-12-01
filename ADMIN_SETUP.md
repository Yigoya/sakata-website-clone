# Admin Management System - Quick Start Guide

## Backend is Running! ✓

The backend server is now running at: **http://localhost:8000**

## Default Admin Credentials

```
Email: admin@sakata.com
Password: admin123
```

## Important URLs

- **API Documentation**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/healthz
- **Admin Login**: http://localhost:8000/api/auth/login

## Admin Management Endpoints

### Authentication
- `POST /api/auth/login` - Admin login (only admins can login)
- `GET /api/auth/me` - Get current admin profile

### Admin Management (All require admin authentication)
- `GET /api/auth/admins` - List all admins
- `POST /api/auth/admins` - Create new admin
- `GET /api/auth/admins/{id}` - Get specific admin
- `PUT /api/auth/admins/{id}` - Update admin
- `DELETE /api/auth/admins/{id}` - Delete admin

## Key Features

✓ **Admin-Only Access** - No customer signup/login, only admins can access
✓ **Full CRUD Operations** - Create, read, update, delete admins
✓ **Security** - Password hashing with bcrypt, JWT tokens
✓ **Self-Protection** - Admins cannot delete or deactivate themselves
✓ **Email Validation** - Prevents duplicate emails

## Testing the API

### 1. Login as Admin
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@sakata.com","password":"admin123"}'
```

### 2. Create New Admin (use token from login)
```bash
curl -X POST http://localhost:8000/api/auth/admins \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "first_name":"John",
    "last_name":"Doe",
    "email":"john@sakata.com",
    "password":"secure123",
    "company":"Sakata Seed"
  }'
```

### 3. List All Admins
```bash
curl http://localhost:8000/api/auth/admins \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Starting the Backend

To start the backend server in the future:

```bash
cd sakata-backend
poetry run python start_server.py
```

Or use the shell script:
```bash
cd sakata-backend
./run.sh
```

## Database

The system uses SQLite database stored at: `sakata-backend/sakata.db`

The default admin is automatically created on first startup.

## Next Steps

1. Visit http://localhost:8000/docs to explore the interactive API documentation
2. Login with the default admin credentials
3. Create additional admin accounts as needed
4. Change the default admin password for security

---

**Note**: Customer authentication has been completely removed. Only admins can access the system.
