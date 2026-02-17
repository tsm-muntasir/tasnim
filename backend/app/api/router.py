from fastapi import APIRouter

from app.api.routes import accounts, auth, inventory, orders, production, quality, users

api_router = APIRouter(prefix="/api/v1")
api_router.include_router(auth.router)
api_router.include_router(users.router)
api_router.include_router(orders.router)
api_router.include_router(inventory.router)
api_router.include_router(production.router)
api_router.include_router(quality.router)
api_router.include_router(accounts.router)
