from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import or_

from database import get_db
from apps.models import Doctor
from fastapi import HTTPException

router = APIRouter(prefix="/doctors", tags=["Doctors"])


@router.get("/")
def get_doctors(
    search: str = None,
    specialization: str = None,
    department_id: int = None,
    available: bool = None,
    min_fee: float = None,
    max_fee: float = None,
    db: Session = Depends(get_db)
):

    query = db.query(Doctor)

    # SEARCH (doctor fields only)
    if search:
        query = query.filter(
            Doctor.specialization.ilike(f"%{search}%")
        )

    # specialization filter
    if specialization:
        query = query.filter(Doctor.specialization == specialization)

    # department filter (IMPORTANT FIX)
    if department_id:
        query = query.filter(Doctor.department_id == department_id)

    # availability FIX (tinyint issue)
    if available is not None:
        query = query.filter(Doctor.availability_status == "available" if available else "unavailable")

    # fee filter (your column is consultation_fee)
    if min_fee is not None:
        query = query.filter(Doctor.consultation_fee >= min_fee)

    if max_fee is not None:
        query = query.filter(Doctor.consultation_fee <= max_fee)

    return query.all()

@router.get("/{doctor_id}")
def get_doctor(
    doctor_id: int,
    db: Session = Depends(get_db)
):
    doctor = db.query(Doctor).filter(
        Doctor.id == doctor_id
    ).first()

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    return doctor