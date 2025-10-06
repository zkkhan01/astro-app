from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routes import logbook_routes

app = FastAPI(title="Astronaut Monitoring System",
    docs_url=None,
    redoc_url=None,
    openapi_url=None )

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.get("/")
def root():
    return {"message": "Astronaut Monitoring Backend running 🚀"}

@app.get("/health")
def health():
    return {"status": "ok"}

app.include_router(logbook_routes.router)
