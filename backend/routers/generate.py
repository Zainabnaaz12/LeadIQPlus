from fastapi import APIRouter, HTTPException
from ..generate import generate_and_insert_leads

router = APIRouter()

@router.post("/generate_data")
def generate_data(num_leads: int = 10):
    try:
        generate_and_insert_leads(num_leads)
        return {"message": f"Generated and inserted {num_leads} leads."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
