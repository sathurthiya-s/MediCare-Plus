from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from apps.models import Notification
from apps.auth import get_current_user

router = APIRouter(prefix="/notifications", tags=["Notifications"])


# GET ONLY LOGGED-IN USER NOTIFICATIONS
@router.get("/")
def get_notifications(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return db.query(Notification).filter(
        Notification.user_id == current_user.id
    ).order_by(Notification.id.desc()).all()


# MARK AS READ
@router.put("/{id}/read")
def mark_read(id: int, db: Session = Depends(get_db)):

    notif = db.query(Notification).filter(Notification.id == id).first()

    notif.read = True
    db.commit()

    return {"message": "Marked as read"}