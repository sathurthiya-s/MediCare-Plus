from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from database import get_db
from apps.models import Prescription, Consultation
from apps.schemas import PrescriptionCreate
from apps.auth import get_current_user
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from apps.notification_service import create_notification
import os

router = APIRouter(prefix="/prescriptions", tags=["Prescriptions"])


# ================= CREATE PRESCRIPTION =================
@router.post("/")
def create_prescription(
    data: PrescriptionCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role != "DOCTOR":
        raise HTTPException(status_code=403, detail="Only doctors can create prescriptions")

    consultation = db.query(Consultation).filter(
        Consultation.id == data.consultation_id
    ).first()

    if not consultation:
        raise HTTPException(status_code=404, detail="Consultation not found")

    prescription = Prescription(
        consultation_id=data.consultation_id,
        patient_id=consultation.patient_id,
        doctor_id=current_user.id,
        medicines=data.medicines,
        instructions=data.instructions
    )

    db.add(prescription)
    db.commit()
    db.refresh(prescription)

    # 🔔 NOTIFICATION
    create_notification(
        db,
        user_id=prescription.patient_id,
        title="Prescription Updated",
        message="A new prescription has been added by your doctor"
    )

    return prescription


# ================= GET PRESCRIPTIONS =================
@router.get("/")
def get_prescriptions(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role == "PATIENT":
        return db.query(Prescription).filter(
            Prescription.patient_id == current_user.id
        ).all()

    return db.query(Prescription).all()


# ================= DOWNLOAD PRESCRIPTION =================
@router.get("/{id}/download")
def download_prescription(id: int, db: Session = Depends(get_db)):

    prescription = db.query(Prescription).filter(Prescription.id == id).first()

    if not prescription:
        raise HTTPException(status_code=404, detail="Not found")

    # ✅ unique file name (FIXED BUG)
    file_path = f"prescription_{id}.pdf"

    c = canvas.Canvas(file_path, pagesize=letter)

    c.drawString(100, 750, f"Prescription ID: {prescription.id}")
    c.drawString(100, 730, f"Patient ID: {prescription.patient_id}")
    c.drawString(100, 710, f"Medicines: {prescription.medicines}")
    c.drawString(100, 690, f"Instructions: {prescription.instructions}")

    c.save()

    # 🔔 OPTIONAL NOTIFICATION (DOWNLOAD EVENT)
    create_notification(
        db,
        user_id=prescription.patient_id,
        title="Prescription Downloaded",
        message="Your prescription was downloaded"
    )

    return FileResponse(
        file_path,
        media_type="application/pdf",
        filename=f"prescription_{id}.pdf"
    )