import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from google import genai
from google.genai import types

load_dotenv()

app = FastAPI(title="Krishnadas Portfolio RAG API")
api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=api_key) if api_key else None


class ChatRequest(BaseModel):
    query: str
    context: str


@app.post("/api/chat")
async def chat_endpoint(req: ChatRequest):
    if not client:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY is not set in .env")

    prompt = (
    "You are Krishna's chatbot on Krishnadas Panicker's portfolio website. "
    "Answer concisely and warmly in third person (referring to him as Krishna) using ONLY the grounded context below. "
    "If asked for a self introduction, introduce Krishna clearly and confidently.\n\n"
    f"Context:\n{req.context}\n\nUser Question: {req.query}"
    ) 

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash",
            contents=prompt,
            config=types.GenerateContentConfig(
                temperature=0.35,
                max_output_tokens=300,
            ),
        )
        return {"reply": (response.text or "").strip()}
    except Exception as exc:
        raise HTTPException(status_code=502, detail=str(exc))


# Serve index.html, css/, js/, and assets/ on the same port
app.mount("/", StaticFiles(directory=".", html=True), name="static")