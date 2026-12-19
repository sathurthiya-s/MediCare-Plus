from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps.models import Doctor, DoctorSchedule, User
from apps.schemas import DoctorScheduleCreate, DoctorScheduleUpdate

router = APIRouter(
    prefix="/doctor-schedules",
    tags=["Doctor Schedule"]
)


@router.post("/")
def create_schedule(
    data: DoctorScheduleCreate,
    db: Session = Depends(get_db)
):

    doctor = db.query(Doctor).filter(
        Doctor.id == data.doctor_id
    ).first()

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    schedule = DoctorSchedule(
        doctor_id=data.doctor_id,
        day=data.day,
        start_time=data.start_time,
        end_time=data.end_time,
        slot_duration=data.slot_duration
    )

    db.add(schedule)
    db.commit()
    db.refresh(schedule)

    return schedule

@router.get("/")
def get_schedules(db: Session = Depends(get_db)):

    schedules = (
        db.query(
            DoctorSchedule.id,
            DoctorSchedule.day,
            DoctorSchedule.start_time,
            DoctorSchedule.end_time,
            DoctorSchedule.slot_duration,
            DoctorSchedule.is_active,

            User.full_name.label("doctor_name"),

            Doctor.specialization,
            Doctor.experience,
            Doctor.consultation_fee
        )
        .join(
            Doctor,
            Doctor.id == DoctorSchedule.doctor_id
        )
        .join(
            User,
            User.id == Doctor.user_id
        )
        .all()
    )

    result = []

    for s in schedules:
        result.append({
            "id": s.id,
            "doctor_name": s.doctor_name,
            "specialization": s.specialization,
            "experience": s.experience,
            "consultation_fee": s.consultation_fee,
            "day": s.day,
            "start_time": s.start_time,
            "end_time": s.end_time,
            "slot_duration": s.slot_duration,
            "is_active": s.is_active
        })

    return result

@router.get("/{schedule_id}")
def get_schedule(
    schedule_id: int,
    db: Session = Depends(get_db)
):

    schedule = db.query(
        DoctorSchedule
    ).filter(
        DoctorSchedule.id == schedule_id
    ).first()

    if not schedule:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found"
        )

    return schedule


@router.put("/{schedule_id}")
def update_schedule(
    schedule_id: int,
    data: DoctorScheduleUpdate,
    db: Session = Depends(get_db)
):

    schedule = db.query(
        DoctorSchedule
    ).filter(
        DoctorSchedule.id == schedule_id
    ).first()

    if not schedule:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found"
        )

    for key, value in data.dict(
        exclude_unset=True
    ).items():
        setattr(schedule, key, value)

    db.commit()
    db.refresh(schedule)

    return schedule


@router.delete("/{schedule_id}")
def delete_schedule(
    schedule_id: int,
    db: Session = Depends(get_db)
):

    schedule = db.query(
        DoctorSchedule
    ).filter(
        DoctorSchedule.id == schedule_id
    ).first()

    if not schedule:
        raise HTTPException(
            status_code=404,
            detail="Schedule not found"
        )

    db.delete(schedule)
    db.commit()

    return {
        "message": "Deleted successfully"
    }