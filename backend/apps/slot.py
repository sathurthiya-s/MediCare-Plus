from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps.models import DoctorSlot
from apps.schemas import SlotCreate
from apps.auth import get_current_user

router = APIRouter(
    prefix="/slots",
    tags=["Doctor Slots"]
)


# CREATE SLOT

@router.post("/")
def create_slot(
    data: SlotCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role not in ["ADMIN", "DOCTOR"]:
        raise HTTPException(
            status_code=403,
            detail="Not allowed"
        )

    slot = DoctorSlot(
        doctor_id=data.doctor_id,
        slot_date=data.slot_date,
        start_time=data.start_time,
        end_time=data.end_time,
        status="AVAILABLE"
    )

    db.add(slot)
    db.commit()
    db.refresh(slot)

    return slot


# GET ALL SLOTS

@router.get("/available/{doctor_id}")
def available_slots(doctor_id: int, db: Session = Depends(get_db)):
    return db.query(DoctorSlot).filter(
        DoctorSlot.doctor_id == doctor_id,
        DoctorSlot.status == "AVAILABLE"
    ).all()


# AVAILABLE SLOTS

@router.get("/available/{doctor_id}")
def available_slots(
    doctor_id: int,
    db: Session = Depends(get_db)
):

    return db.query(DoctorSlot).filter(
        DoctorSlot.doctor_id == doctor_id,
        DoctorSlot.status == "AVAILABLE"
    ).all()


# DELETE SLOT

@router.delete("/{slot_id}")
def delete_slot(
    slot_id: int,
    db: Session = Depends(get_db)
):

    slot = db.query(DoctorSlot).filter(
        DoctorSlot.id == slot_id
    ).first()

    if not slot:
        raise HTTPException(
            status_code=404,
            detail="Slot not found"
        )

    db.delete(slot)
    db.commit()

    return {
        "message": "Slot deleted"
    }