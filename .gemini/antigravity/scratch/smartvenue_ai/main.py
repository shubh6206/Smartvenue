from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel
from logic import DecisionEngine

app = FastAPI(title="SmartVenue AI")

# --- ADD THIS SECURITY BLOCK ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allows all origins
    allow_credentials=True,
    allow_methods=["*"], # Allows all methods
    allow_headers=["*"], # Allows all headers
)
# -------------------------------

# Mount static files and templates
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

engine = DecisionEngine()

class ChatRequest(BaseModel):
    message: str
    location: str = "South" # Added memory payload

from data import ANALYTICS_DATA

@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    return templates.TemplateResponse(request=request, name="landing.html")

@app.get("/chat", response_class=HTMLResponse)
async def read_chat(request: Request):
    return templates.TemplateResponse(request=request, name="chat.html")

@app.get("/admin", response_class=HTMLResponse)
async def read_admin(request: Request):
    return templates.TemplateResponse(request=request, name="admin.html")

@app.post("/api/chat")
async def chat_endpoint(payload: ChatRequest):
    response = engine.process_query(payload.message, payload.location)
    return response

@app.get("/api/analytics")
async def get_analytics():
    return ANALYTICS_DATA

@app.get("/api/health")
async def health_check():
    return {"status": "online", "engine": "SmartVenue AI Decision Engine v1.0"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
