from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from llm import generate_reply

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

conversation_store = {}

class ChatRequest(BaseModel):
    scenario: str
    message: str
    session_id: str

@app.get("/")
def root():
    return {
        "message": "Backend Running"
    }

@app.post("/chat")
def chat(data: ChatRequest):

    if (
        data.session_id
        not in conversation_store
    ):
        conversation_store[
            data.session_id
        ] = []

    conversation_store[
        data.session_id
    ].append(
        f"User: {data.message}"
    )

    history = "\n".join(
        conversation_store[
            data.session_id
        ]
    )

    reply = generate_reply(
        data.scenario,
        history
    )

    conversation_store[
        data.session_id
    ].append(
        f"AI: {reply}"
    )

    return {
        "reply": reply
    }