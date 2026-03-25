from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.agent import run_agent

app = FastAPI(title="AI CRM Ultra")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "AI CRM Ultra Running"}

@app.post("/chat")
def chat(data: dict):
    return run_agent(data["text"])