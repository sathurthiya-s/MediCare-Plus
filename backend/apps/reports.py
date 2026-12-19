# apps/reports.py

from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)
from reportlab.lib.styles import getSampleStyleSheet

from database import get_db
from apps.models import (
    Appointment,
    MedicalRecord,
    Bill
)

import os

router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)

@router.get("/appointments")
def appointment_reports(
    db: Session = Depends(get_db)
):

    reports = db.query(
        Appointment
    ).all()

    return reports

@router.get("/medical")
def medical_reports(
    db: Session = Depends(get_db)
):

    reports = db.query(
        MedicalRecord
    ).all()

    return reports

@router.get("/billing")
def billing_reports(
    db: Session = Depends(get_db)
):

    reports = db.query(
        Bill
    ).all()

    return reports

@router.get("/download-pdf")
def download_pdf(
    db: Session = Depends(get_db)
):

    pdf_path = "hospital_report.pdf"

    doc = SimpleDocTemplate(pdf_path)

    styles = getSampleStyleSheet()

    elements = []

    elements.append(
        Paragraph(
            "MediCare Plus Reports",
            styles["Title"]
        )
    )

    elements.append(Spacer(1, 20))

    appointments = db.query(
        Appointment
    ).count()

    records = db.query(
        MedicalRecord
    ).count()

    bills = db.query(
        Bill
    ).count()

    elements.append(
        Paragraph(
            f"Appointments : {appointments}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"Medical Records : {records}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"Bills : {bills}",
            styles["Normal"]
        )
    )

    doc.build(elements)

    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="MediCare_Report.pdf"
    )