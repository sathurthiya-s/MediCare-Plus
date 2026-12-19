from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from database import get_db
from apps.models import (
    LabTest, Review, User, Appointment, Prescription, Bill,
    Department, Doctor
)
from apps.auth import get_current_user

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

# ================= ADMIN DASHBOARD =================
@router.get("/admin")
def admin_dashboard(db: Session = Depends(get_db)):

    # 🔥 SAFE ROLE MATCH (FIX FOR 0 ISSUE)
    doctors = db.query(User).filter(User.role.ilike("doctor")).count()
    patients = db.query(User).filter(User.role.ilike("patient")).count()

    appointments = db.query(Appointment).count()

    paid_bills = db.query(Bill).filter(Bill.status.ilike("paid")).all()
    revenue = sum(b.amount for b in paid_bills) if paid_bills else 0

    booked = db.query(Appointment).filter(Appointment.status.ilike("booked")).count()
    cancelled = db.query(Appointment).filter(Appointment.status.ilike("cancelled")).count()
    completed = db.query(Appointment).filter(Appointment.status.ilike("completed")).count()
    rescheduled = db.query(Appointment).filter(Appointment.status.ilike("rescheduled")).count()

    departments = db.query(Department).all()

    department_stats = []

    for dept in departments:
        doctor_count = db.query(Doctor).filter(
            Doctor.department_id == dept.id
        ).count()

        department_stats.append({
            "department": dept.name,
            "doctors": doctor_count
        })

    # ✅ REAL PATIENT SATISFACTION FROM REVIEWS
    reviews = db.query(Review).all()

    if reviews:
        avg_rating = sum(r.rating for r in reviews if r.rating) / len(reviews)
        satisfaction_percent = round((avg_rating / 5) * 100, 2)
    else:
        avg_rating = 0
        satisfaction_percent = 0

    return {
        "doctors": doctors,
        "patients": patients,
        "appointments": appointments,
        "revenue": revenue,

        "analytics": {
            "booked": booked,
            "cancelled": cancelled,
            "completed": completed,
            "rescheduled": rescheduled
        },

        "department_stats": department_stats,

        "patient_satisfaction": {
            "average_rating": round(avg_rating, 2),
            "satisfaction_percent": satisfaction_percent
        }
    }


# ================= DOCTOR DASHBOARD =================
@router.get("/doctor/{doctor_id}")
def doctor_dashboard(doctor_id: int, db: Session = Depends(get_db)):

    return {
        "appointments": db.query(Appointment).filter(Appointment.doctor_id == doctor_id).count(),
        "prescriptions": db.query(Prescription).filter(Prescription.doctor_id == doctor_id).count()
    }


@router.get("/doctor")
def doctor_dashboard(db: Session = Depends(get_db), current_user=Depends(get_current_user)):

    return {
        "patients": db.query(Appointment).filter(Appointment.doctor_id == current_user.id).distinct(Appointment.patient_id).count(),
        "appointments": db.query(Appointment).filter(Appointment.doctor_id == current_user.id).count(),
        "prescriptions": db.query(Prescription).filter(Prescription.doctor_id == current_user.id).count(),
        "reports": db.query(LabTest).filter(LabTest.doctor_id == current_user.id).count(),
        "recentAppointments": db.query(Appointment)
            .filter(Appointment.doctor_id == current_user.id)
            .order_by(Appointment.id.desc())
            .limit(5)
            .all()
    }


# ================= PATIENT DASHBOARD =================
@router.get("/patient/{patient_id}")
def patient_dashboard(patient_id: int, db: Session = Depends(get_db)):

    return {
        "appointments": db.query(Appointment).filter(Appointment.patient_id == patient_id).count(),
        "prescriptions": db.query(Prescription).filter(Prescription.patient_id == patient_id).count(),
        "bills": db.query(Bill).filter(Bill.patient_id == patient_id).count()
    }