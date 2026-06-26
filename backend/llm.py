import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

def generate_reply(
    scenario,
    conversation_history
):
    prompt = f"""
You are conducting a realistic voice-based conversation.

Scenario:
{scenario}

Conversation History:
{conversation_history}

Rules:
- Be conversational and professional.
- Ask only ONE question at a time.
- Never repeat a question already asked.
- Build naturally on previous answers.
- Keep responses short (1-3 sentences).
- Continue the conversation realistically.

Respond as the AI interviewer.
"""

    response = model.generate_content(
        prompt
    )

    return response.text