from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from apps.models import Appointment,DoctorSlot, Patient
from apps.schemas import AppointmentCreate, AppointmentUpdate
from apps.auth import get_current_user
from apps.notification_service import create_notification
from apps.audit_service import create_audit_log
from apps.models import Appointment, Patient

router = APIRouter(prefix="/appointments", tags=["Appointments"])


# ================= BOOK APPOINTMENT =================
@router.post("/")
def book_appointment(
    data: AppointmentCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    # Only patients can book
    if current_user.role != "PATIENT":
        raise HTTPException(
            status_code=403,
            detail="Only patients can book appointments"
        )

    # Get patient profile using user_id
    patient = db.query(Patient).filter(
        Patient.user_id == current_user.id
    ).first()

    if not patient:
        raise HTTPException(
            status_code=404,
            detail="Patient profile not found"
        )

    # Check slot
    slot = db.query(DoctorSlot).filter(
        DoctorSlot.id == data.slot_id
    ).first()

    if not slot:
        raise HTTPException(
            status_code=404,
            detail="Slot not found"
        )

    if slot.status == "BOOKED":
        raise HTTPException(
            status_code=400,
            detail="Slot already booked"
        )

    # Create appointment
    appointment = Appointment(
        patient_id=patient.id,   # FIXED HERE
        doctor_id=data.doctor_id,
        appointment_date=f"{slot.slot_date} {slot.start_time}",
        reason=data.reason,
        status="BOOKED"
    )

    # Mark slot booked
    slot.status = "BOOKED"

    db.add(appointment)

    create_audit_log(
        db=db,
        user_id=current_user.id,
        activity="Booked Appointment",
        module="Appointments"
    )

    db.commit()
    db.refresh(appointment)

    create_notification(
        db,
        user_id=current_user.id,
        title="Appointment Confirmed",
        message=f"Your appointment is booked for {slot.slot_date} {slot.start_time}"
    )

    return appointment


# ================= GET APPOINTMENTS =================
@router.get("/")
def get_appointments(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role == "PATIENT":

        patient = db.query(Patient).filter(
            Patient.user_id == current_user.id
        ).first()

        if not patient:
            return []

        return db.query(Appointment).filter(
            Appointment.patient_id == patient.id
        ).all()

    elif current_user.role == "DOCTOR":

        return db.query(Appointment).filter(
            Appointment.doctor_id == current_user.id
        ).all()

    elif current_user.role == "ADMIN":

        return db.query(Appointment).all()

    return []

# ================= CANCEL APPOINTMENT =================
@router.put("/{appointment_id}/cancel")
def cancel_appointment(
    appointment_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()

    if not appt:
        raise HTTPException(status_code=404, detail="Not found")

    if current_user.role == "PATIENT" and appt.patient_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not allowed")

    appt.status = "CANCELLED"
    db.commit()

    # 🔔 NOTIFICATION
    create_notification(
        db,
        user_id=appt.patient_id,
        title="Appointment Cancelled",
        message="Your appointment has been cancelled"
    )

    return {"message": "Cancelled successfully"}


# ================= RESCHEDULE APPOINTMENT =================
@router.put("/{appointment_id}/reschedule")
def reschedule_appointment(
    appointment_id: int,
    data: AppointmentUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()

    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")

    if current_user.role == "PATIENT" and appt.patient_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not allowed")

    if data.appointment_date:
        appt.appointment_date = data.appointment_date

    appt.status = "RESCHEDULED"
    db.commit()

    # 🔔 NOTIFICATION
    create_notification(
        db,
        user_id=appt.patient_id,
        title="Appointment Rescheduled",
        message=f"New date: {appt.appointment_date}"
    )

    return {"message": "Appointment rescheduled"}


# ================= APPOINTMENT HISTORY =================
@router.get("/history")
def appointment_history(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role == "PATIENT":
        return db.query(Appointment).filter(
            Appointment.patient_id == current_user.id
        ).all()

    if current_user.role == "ADMIN":
        return db.query(Appointment).all()

    return []

