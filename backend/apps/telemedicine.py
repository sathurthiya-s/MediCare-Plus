from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import uuid

from database import get_db
from apps.models import (
    TelemedicineSession,
    Appointment
)
from apps.schemas import TelemedicineSessionCreate
from apps.auth import get_current_user

router = APIRouter(
    prefix="/telemedicine",
    tags=["Telemedicine"]
)


@router.post("/")
def create_session(
    data: TelemedicineSessionCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role not in ["DOCTOR", "ADMIN"]:
        raise HTTPException(
            status_code=403,
            detail="Only doctors can create sessions"
        )

    appointment = db.query(Appointment).filter(
        Appointment.id == data.appointment_id
    ).first()

    if not appointment:
        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    room = f"medicare-{uuid.uuid4().hex[:8]}"

    meeting_link = f"https://meet.jit.si/{room}"

    session = TelemedicineSession(
        appointment_id=data.appointment_id,
        doctor_id=appointment.doctor_id,
        patient_id=appointment.patient_id,
        room_name=room,
        meeting_link=meeting_link
    )

    db.add(session)
    db.commit()
    db.refresh(session)

    return session


@router.get("/")
def get_sessions(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role == "PATIENT":

        return db.query(
            TelemedicineSession
        ).filter(
            TelemedicineSession.patient_id == current_user.id
        ).all()

    return db.query(
        TelemedicineSession
    ).all()