from fastapi import Depends, APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
import io

from .. import crud
from ..database import get_db

router = APIRouter(prefix="/pdf_report", tags=["pdf_report"])

@router.get("")
def get_pdf_report(db: Session = Depends(get_db)):
    leads = crud.get_leads(db)
    # Sort by fit_score descending
    sorted_leads = sorted(leads, key=lambda x: x.fit_score or 0, reverse=True)[:10]
    
    # Create PDF
    buffer = io.BytesIO()
    c = canvas.Canvas(buffer, pagesize=letter)
    width, height = letter
    
    c.drawString(100, height - 100, "Top 10 Leads Report")
    y = height - 120
    for lead in sorted_leads:
        c.drawString(100, y, f"Company: {lead.company_name}, Industry: {lead.industry}, Score: {lead.fit_score}")
        y -= 20
        if y < 100:
            c.showPage()
            y = height - 100
    
    c.save()
    buffer.seek(0)
    
    return StreamingResponse(buffer, media_type='application/pdf', headers={"Content-Disposition": "attachment; filename=leads_report.pdf"})
