from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db

from apps.models import (
    PatientAdmission,
    Patient,
    Ward,
    Bed
)

from apps.schemas import (
    AdmissionCreate,
    DischargeSchema
)

router = APIRouter(
    prefix="/admissions",
    tags=["Admissions"]
)

@router.post("/")
def admit_patient(
    data: AdmissionCreate,
    db: Session = Depends(get_db)
):

    bed = db.query(Bed).filter(
        Bed.id == data.bed_id
    ).first()

    if not bed:
        raise HTTPException(
            status_code=404,
            detail="Bed not found"
        )

    if bed.is_occupied:
        raise HTTPException(
            status_code=400,
            detail="Bed already occupied"
        )

    admission = PatientAdmission(
        patient_id=data.patient_id,
        ward_id=data.ward_id,
        bed_id=data.bed_id,
        diagnosis=data.diagnosis
    )

    bed.is_occupied = True

    db.add(admission)
    db.commit()
    db.refresh(admission)

    return admission

@router.put("/{admission_id}/discharge")
def discharge_patient(
    admission_id: int,
    db: Session = Depends(get_db)
):

    admission = db.query(
        PatientAdmission
    ).filter(
        PatientAdmission.id == admission_id
    ).first()

    if not admission:
        raise HTTPException(
            status_code=404,
            detail="Admission not found"
        )

    admission.status = "DISCHARGED"

    admission.discharge_date = datetime.utcnow()

    bed = db.query(Bed).filter(
        Bed.id == admission.bed_id
    ).first()

    if bed:
        bed.is_occupied = False

    db.commit()

    return {
        "message": "Patient discharged"
    }
@router.get("/")
def get_admissions(
    db: Session = Depends(get_db)
):
    return db.query(
        PatientAdmission
    ).all()
    
@router.get("/discharge-reports")
def discharge_reports(
    db: Session = Depends(get_db)
):
    discharged = db.query(
        PatientAdmission
    ).filter(
        PatientAdmission.status == "DISCHARGED"
    ).all()

    reports = []

    for item in discharged:

        stay_days = 0

        if item.discharge_date:
            stay_days = (
                item.discharge_date -
                item.admission_date
            ).days

        reports.append({
            "id": item.id,
            "patient_id": item.patient_id,
            "ward_id": item.ward_id,
            "bed_id": item.bed_id,
            "diagnosis": item.diagnosis,
            "admission_date": item.admission_date,
            "discharge_date": item.discharge_date,
            "stay_days": stay_days,
            "status": item.status
        })

    return reports
    
@router.get("/{patient_id}")
def patient_history(
    patient_id: int,
    db: Session = Depends(get_db)
):
    return db.query(
        PatientAdmission
    ).filter(
        PatientAdmission.patient_id == patient_id
    ).all()
    
