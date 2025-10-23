from fastapi import Depends, APIRouter
from sqlalchemy.orm import Session
from typing import List

from .. import crud, schemas, scoring
from ..database import get_db

router = APIRouter(prefix="/score", tags=["score"])

@router.post("", response_model=List[schemas.Lead])
def compute_scores(db: Session = Depends(get_db)):
    leads = crud.get_leads(db)
    for lead in leads:
        lead.fit_score = scoring.calculate_fit_score(lead)
        db.commit()
        db.refresh(lead)
    return leads
