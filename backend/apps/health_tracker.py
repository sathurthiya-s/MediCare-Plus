from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from apps.models import HealthTracker

router = APIRouter(
    prefix="/health",
    tags=["Health Tracker"]
)

@router.post("/")
def create_health(data: dict, db: Session = Depends(get_db)):

    record = HealthTracker(**data)

    db.add(record)
    db.commit()
    db.refresh(record)

    return record


@router.get("/{patient_id}")
def get_health(patient_id: int, db: Session = Depends(get_db)):

    return db.query(HealthTracker)\
        .filter(HealthTracker.patient_id == patient_id)\
        .all()