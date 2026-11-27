from fastapi import FastAPI

app = FastAPI(
    title="IntelliDesk AI",
    description="AI-powered HelpDesk Management System",
    version="0.1.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to IntelliDesk AI!"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }

