from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps.models import MedicalRecord
from apps.schemas import MedicalRecordCreate
from apps.auth import get_current_user
from apps.audit_service import create_audit_log

router = APIRouter(prefix="/medical-records", tags=["Medical Records"])


# ================= CREATE RECORD =================
@router.post("/")
def create_record(
    data: MedicalRecordCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role != "DOCTOR":
        raise HTTPException(status_code=403, detail="Only doctors can add records")

    record = MedicalRecord(
        patient_id=data.patient_id,
        doctor_id=current_user.id,
        title=data.title,
        diagnosis=data.diagnosis,
        treatment=data.treatment
    )
    create_audit_log(
    db=db,
    user_id=current_user.id,
    activity="Created Medical Record",
    module="Medical Records"
)

    db.add(record)
    db.commit()
    db.refresh(record)

    return record


# ================= GET RECORDS =================
@router.get("/")
def get_records(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role == "PATIENT":
        return db.query(MedicalRecord).filter(
            MedicalRecord.patient_id == current_user.id
        ).all()

    return db.query(MedicalRecord).all()


# ================= DELETE RECORD =================
@router.delete("/{record_id}")
def delete_record(
    record_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    record = db.query(MedicalRecord).filter(MedicalRecord.id == record_id).first()

    if not record:
        raise HTTPException(status_code=404, detail="Not found")

    if current_user.role != "DOCTOR":
        raise HTTPException(status_code=403, detail="Only doctor can delete")

    db.delete(record)
    db.commit()

    return {"message": "Deleted successfully"}