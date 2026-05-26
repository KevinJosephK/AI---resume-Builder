# AI Resume Builder

A full-stack AI resume bullet generator built with React, FastAPI, and the OpenAI API.

## Features

- Paste rough experience/project notes
- Select resume section type
- Generate polished ATS-friendly resume bullets
- Clean React UI
- FastAPI backend
- OpenAI API integration

## Tech Stack

Frontend:
- React
- Vite
- CSS

Backend:
- Python
- FastAPI
- OpenAI API

## Project Structure

```txt
ai_resume_builder/
  frontend/
  backend/
```

## Setup

### 1. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Mac/Linux
# venv\Scripts\activate    # Windows

pip install -r requirements.txt
cp .env.example .env
```

Add your OpenAI API key inside `.env`:

```txt
OPENAI_API_KEY=your_api_key_here
```

Run backend:

```bash
uvicorn main:app --reload
```

Backend runs at:

```txt
http://127.0.0.1:8000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```txt
http://localhost:5173
```

## Example Input

```txt
Built a study app that lets students upload PDFs and ask questions. Used React, Python, FastAPI, and OpenAI API.
```

## Example Output

```txt
- Developed a full-stack study assistant that enabled students to upload PDFs and query document content using React, FastAPI, and OpenAI APIs.
```
