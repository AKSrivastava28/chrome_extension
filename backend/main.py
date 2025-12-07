from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import match_score, suggestions

app = FastAPI(
    title="AI Resume Match Backend",
    version="1.0.0"
)

# Allow CORS for local dev + Chrome extension
origins = [
    "http://localhost",
    "http://127.0.0.1",
    "http://127.0.0.1:5173",  # Vite dev
    # you can add specific chrome-extension://ID here later if you want
    "*",  # for dev only, you can restrict later
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(match_score.router)
app.include_router(suggestions.router)


@app.get("/")
def root():
    return {"message": "AI Resume Match API is running"}
