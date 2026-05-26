import os
from typing import Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI
from pydantic import BaseModel, Field

load_dotenv()

app = FastAPI(title="AI Resume Builder API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


class ResumeRequest(BaseModel):
    raw_text: str = Field(..., min_length=10)
    section_type: Literal["project", "experience", "leadership", "skills"] = "project"
    tone: Literal["concise", "technical", "impactful"] = "impactful"


class ResumeResponse(BaseModel):
    bullets: list[str]


@app.get("/")
def root():
    return {"message": "AI Resume Builder API is running"}


@app.post("/generate", response_model=ResumeResponse)
def generate_resume_bullets(request: ResumeRequest):
    if not os.getenv("OPENAI_API_KEY"):
        raise HTTPException(
            status_code=500,
            detail="OPENAI_API_KEY is missing. Add it to your .env file.",
        )

    prompt = f"""
You are an expert technical resume writer for computer science students.

Rewrite the user's rough notes into 3 strong ATS-friendly resume bullet points.

Rules:
- Start every bullet with a strong action verb.
- Focus on software engineering impact.
- Mention relevant technologies when possible.
- Keep each bullet under 25 words.
- Do not invent fake metrics unless the user provided them.
- Make the bullets sound natural, not exaggerated.
- Section type: {request.section_type}
- Tone: {request.tone}

User notes:
{request.raw_text}

Return only the bullet points, one per line.
"""

    try:
        completion = client.chat.completions.create(
            model="gpt-4.1-mini",
            messages=[
                {
                    "role": "system",
                    "content": "You write polished computer science resume bullets.",
                },
                {"role": "user", "content": prompt},
            ],
            temperature=0.5,
        )

        text = completion.choices[0].message.content or ""
        bullets = [
            line.strip().lstrip("-• ").strip()
            for line in text.splitlines()
            if line.strip()
        ]

        return {"bullets": bullets}

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
