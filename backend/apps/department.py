from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps.models import Department, Doctor

router = APIRouter(prefix="/departments", tags=["Departments"])


# CREATE DEPARTMENT
@router.post("/")
def create_department(data: dict, db: Session = Depends(get_db)):

    existing = db.query(Department).filter(
        Department.name == data["name"]
    ).first()

    if existing:
        return {
            "message": "Department already exists",
            "department": existing
        }

    dept = Department(
        name=data["name"],
        description=data.get("description")
    )

    db.add(dept)
    db.commit()
    db.refresh(dept)

    return dept


# GET ALL DEPARTMENTS
@router.get("/")
def get_departments(db: Session = Depends(get_db)):
    return db.query(Department).all()


# ASSIGN DOCTOR TO DEPARTMENT
@router.put("/assign-doctor/{doctor_id}/{department_id}")
def assign_doctor(doctor_id: int, department_id: int, db: Session = Depends(get_db)):

    doctor = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")

    dept = db.query(Department).filter(Department.id == department_id).first()
    if not dept:
        raise HTTPException(status_code=404, detail="Department not found")

    doctor.department_id = department_id

    db.commit()
    return {"message": "Doctor assigned successfully"}

@router.get("/stats")
def department_stats(db: Session = Depends(get_db)):

    departments = db.query(Department).all()

    result = []

    for dept in departments:
        count = db.query(Doctor).filter(
            Doctor.department_id == dept.id
        ).count()

        result.append({
            "id": dept.id,
            "name": dept.name,
            "doctors": count
        })

    return result