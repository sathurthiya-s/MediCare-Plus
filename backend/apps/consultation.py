from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps.models import Consultation, Appointment
from apps.schemas import ConsultationCreate, ConsultationUpdate
from apps.auth import get_current_user

router = APIRouter(prefix="/consultations", tags=["Consultations"])


# ================= START CONSULTATION =================
@router.post("/")
def start_consultation(
    data: ConsultationCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    appointment = db.query(Appointment).filter(Appointment.id == data.appointment_id).first()

    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")

    consultation = Consultation(
        appointment_id=data.appointment_id,
        patient_id=appointment.patient_id,
        doctor_id=appointment.doctor_id,
        status="ONGOING"
    )

    db.add(consultation)
    db.commit()
    db.refresh(consultation)

    return consultation


# ================= GET CONSULTATIONS =================
@router.get("/")
def get_consultations(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role == "PATIENT":
        return db.query(Consultation).filter(Consultation.patient_id == current_user.id).all()

    if current_user.role == "DOCTOR":
        return db.query(Consultation).filter(Consultation.doctor_id == current_user.id).all()

    return db.query(Consultation).all()


# ================= UPDATE NOTES =================
@router.put("/{consultation_id}")
def update_consultation(
    consultation_id: int,
    data: ConsultationUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    consultation = db.query(Consultation).filter(Consultation.id == consultation_id).first()

    if not consultation:
        raise HTTPException(status_code=404, detail="Not found")

    if data.notes:
        consultation.notes = data.notes

    if data.prescription:
        consultation.prescription = data.prescription

    if data.status:
        consultation.status = data.status

    db.commit()

    return {"message": "Updated successfully"}