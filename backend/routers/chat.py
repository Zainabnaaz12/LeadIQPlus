from fastapi import APIRouter, HTTPException
import requests
import os
from dotenv import load_dotenv
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..crud import get_leads
from ..schemas import Lead, ChatQuery
import logging

load_dotenv()

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/chat", tags=["chat"])

HUGGINGFACE_API_KEY = os.getenv("HUGGINGFACE_API_KEY")

@router.post("")
def chat_query(request: ChatQuery):
    """
    Process natural language query: if it seems like a lead search, filter leads; else, use LLM for response.
    """
    # Simple keyword matching
    industry_keywords = ["tech", "fintech", "health", "ai", "software"]
    location_keywords = ["san francisco", "new york", "london", "berlin"]
    industry = None
    location = None
    for word in request.query.lower().split():
        if word in industry_keywords:
            industry = word
        if word in location_keywords:
            location = word

    # Filter leads
    db: Session = SessionLocal()
    try:
        leads = get_leads(db)
        if industry or location:
            filtered_leads = []
            for lead in leads:
                match = True
                if industry and industry not in lead.industry.lower():
                    match = False
                if location and location not in lead.location.lower():
                    match = False
                if match:
                    filtered_leads.append(lead)
            if filtered_leads:
                return {"response": f"Found {len(filtered_leads)} matching leads: {', '.join([l.company_name for l in filtered_leads])}"}
        # Fallback to LLM
        if HUGGINGFACE_API_KEY:
            try:
                prompt = f"You are a professional lead analyst. Provide detailed, accurate responses about leads. {request.query}"
                response = requests.post(
                    "https://api-inference.huggingface.co/models/microsoft/Phi-3-mini-4k-instruct",
                    headers={"Authorization": f"Bearer {HUGGINGFACE_API_KEY}"},
                    json={"inputs": prompt, "parameters": {"max_new_tokens": 150, "temperature": 0.7}}
                )
                if response.status_code == 200:
                    data = response.json()
                    if isinstance(data, list) and data:
                        generated_text = data[0].get("generated_text", "")
                        # Clean up if query is repeated
                        if generated_text.startswith(prompt):
                            generated_text = generated_text[len(prompt):].strip()
                        return {"response": generated_text.strip()}
                else:
                    logger.error(f"HuggingFace API error: {response.status_code} - {response.text}")
                    return {"response": "Sorry, I couldn't generate a response. Please try again."}
            except Exception as e:
                logger.error(f"Error generating chat response with HuggingFace API: {e}")
                return {"response": "Sorry, I couldn't generate a response. Please try again."}
        else:
            return {"response": "AI chatbot is not configured. HuggingFace API key is missing."}
    except Exception as e:
        return {"response": "An error occurred. Please try again."}
    finally:
        db.close()
