from apps.models import Notification
from database import get_db

def create_notification(db, user_id: int, title: str, message: str):
    notification = Notification(
        user_id=user_id,
        title=title,
        message=message,
        read=False
    )
    db.add(notification)
    db.commit()