from fastapi import Depends, APIRouter, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from typing import List
import pandas as pd

from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/leads", tags=["leads"])

@router.get("", response_model=List[schemas.Lead])
def read_leads(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    leads = crud.get_leads(db, skip=skip, limit=limit)
    return leads

@router.post("/", response_model=schemas.Lead)
def create_lead(lead: schemas.LeadCreate, db: Session = Depends(get_db)):
    return crud.create_lead(db=db, lead=lead)

@router.get("/{lead_id}", response_model=schemas.Lead)
def read_lead(lead_id: int, db: Session = Depends(get_db)):
    db_lead = crud.get_lead(db, lead_id=lead_id)
    if db_lead is None:
        raise HTTPException(status_code=404, detail="Lead not found")
    return db_lead

@router.put("/{lead_id}", response_model=schemas.Lead)
def update_lead(lead_id: int, lead: schemas.LeadUpdate, db: Session = Depends(get_db)):
    db_lead = crud.update_lead(db, lead_id=lead_id, lead=lead)
    if db_lead is None:
        raise HTTPException(status_code=404, detail="Lead not found")
    return db_lead

@router.delete("/{lead_id}", response_model=schemas.Lead)
def delete_lead(lead_id: int, db: Session = Depends(get_db)):
    db_lead = crud.delete_lead(db, lead_id=lead_id)
    if db_lead is None:
        raise HTTPException(status_code=404, detail="Lead not found")
    return db_lead

@router.post("/upload")
async def upload_csv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="File must be CSV")
    df = pd.read_csv(file.file)
    for _, row in df.iterrows():
        lead_data = {
            "company_name": row.get("company_name"),
            "industry": row.get("industry"),
            "location": row.get("location"),
            "funding": row.get("funding", 0.0),
            "growth_rate": row.get("growth_rate", 0.0),
            "github_repos": row.get("github_repos", 0),
            "insight": row.get("insight", "")
        }
        lead = schemas.LeadCreate(**lead_data)
        crud.create_lead(db=db, lead=lead)
    return {"message": "Leads uploaded successfully"}
