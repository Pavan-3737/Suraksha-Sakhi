
from backend.main import app
from backend.extra_routes import router

app.include_router(router)
