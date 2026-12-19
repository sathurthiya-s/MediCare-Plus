from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session
from database import get_db
from apps.models import PatientFeedback
from apps.schemas import FeedbackCreate

router = APIRouter(prefix="/feedback", tags=["Feedback"])


# SUBMIT FEEDBACK
@router.post("/")
def submit_feedback(data: FeedbackCreate, db: Session = Depends(get_db)):

    feedback = PatientFeedback(**data.dict())
    db.add(feedback)
    db.commit()
    db.refresh(feedback)

    return feedback


# GET ALL FEEDBACK
@router.get("/")
def get_feedback(db: Session = Depends(get_db)):
    return db.query(PatientFeedback).order_by(PatientFeedback.id.desc()).all()


# ANALYTICS
@router.get("/analytics/summary")
def feedback_summary(db: Session = Depends(get_db)):

    total = db.query(PatientFeedback).count()

    avg_rating = db.query(func.avg(PatientFeedback.rating)).scalar()

    rating_counts = {
        "5": db.query(PatientFeedback).filter(PatientFeedback.rating == 5).count(),
        "4": db.query(PatientFeedback).filter(PatientFeedback.rating == 4).count(),
        "3": db.query(PatientFeedback).filter(PatientFeedback.rating == 3).count(),
        "2": db.query(PatientFeedback).filter(PatientFeedback.rating == 2).count(),
        "1": db.query(PatientFeedback).filter(PatientFeedback.rating == 1).count(),
    }

    return {
        "total_feedback": total,
        "average_rating": round(avg_rating or 0, 2),
        "rating_distribution": rating_counts
    }