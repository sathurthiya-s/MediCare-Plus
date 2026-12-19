from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps.models import Review
from apps.schemas import ReviewCreate
from apps.auth import get_current_user

router = APIRouter(
    prefix="/reviews",
    tags=["Reviews"]
)


# SUBMIT REVIEW
@router.post("/")
def create_review(
    data: ReviewCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role != "PATIENT":
        raise HTTPException(
            status_code=403,
            detail="Only patients can review doctors"
        )

    review = Review(
        patient_id=current_user.id,
        doctor_id=data.doctor_id,
        rating=data.rating,
        review=data.review
    )

    db.add(review)
    db.commit()
    db.refresh(review)

    return review


# GET REVIEWS
@router.get("/")
def get_reviews(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role == "PATIENT":
        return db.query(Review).filter(
            Review.patient_id == current_user.id
        ).all()

    return db.query(Review).all()


# DOCTOR REVIEWS
@router.get("/doctor/{doctor_id}")
def doctor_reviews(
    doctor_id: int,
    db: Session = Depends(get_db)
):

    reviews = db.query(Review).filter(
        Review.doctor_id == doctor_id
    ).all()

    avg_rating = 0

    if reviews:
        avg_rating = round(
            sum(r.rating for r in reviews) / len(reviews),
            1
        )

    return {
        "average_rating": avg_rating,
        "reviews": reviews
    }