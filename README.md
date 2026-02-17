# Garments ERP System

## Stack
- Frontend: React + Bootstrap
- Backend: FastAPI
- Database: PostgreSQL
- Cache: Redis
- Infrastructure: Docker (Kubernetes ready later)

## Core Modules
1. User & Role Management (RBAC)
2. Order Management
3. Inventory
4. Production Tracking
5. Quality Control
6. Accounts

## Run
```bash
docker compose up --build
```

## Access
- Frontend: `http://localhost:5173`
- Backend Docs: `http://localhost:8000/docs`
- Health: `http://localhost:8000/health`

## Default Admin
- Email: `admin@erp.local`
- Password: `admin123`

## Notes
- Tables auto-create on startup.
- Default roles are seeded on startup.
- Redis is integrated and ready for module-level caching/AI pipeline queues.
