from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from database import get_db
from apps.models import Base
from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey
from pydantic import BaseModel

router = APIRouter(prefix="/medicines", tags=["Medicine Reminder"])

# ===================== MODEL =====================

class MedicineReminder(Base):
    __tablename__ = "medicine_reminders"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, index=True)

    medicine_name = Column(String(255))
    dosage = Column(String(100))
    time_to_take = Column(String(50))  # "08:00 AM"

    is_taken = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)


# ===================== SCHEMAS =====================

class MedicineCreate(BaseModel):
    patient_id: int
    medicine_name: str
    dosage: str
    time_to_take: str


class MedicineOut(BaseModel):
    id: int
    patient_id: int
    medicine_name: str
    dosage: str
    time_to_take: str
    is_taken: bool

    class Config:
        from_attributes = True


# ===================== APIs =====================

@router.post("/")
def create_reminder(data: MedicineCreate, db: Session = Depends(get_db)):

    reminder = MedicineReminder(**data.dict())
    db.add(reminder)
    db.commit()
    db.refresh(reminder)

    return reminder


@router.get("/{patient_id}")
def get_reminders(patient_id: int, db: Session = Depends(get_db)):

    return db.query(MedicineReminder)\
        .filter(MedicineReminder.patient_id == patient_id)\
        .all()


@router.put("/{reminder_id}/taken")
def mark_taken(reminder_id: int, db: Session = Depends(get_db)):

    reminder = db.query(MedicineReminder)\
        .filter(MedicineReminder.id == reminder_id)\
        .first()

    if not reminder:
        raise HTTPException(status_code=404, detail="Not found")

    reminder.is_taken = True
    db.commit()

    return {"message": "Marked as taken"}