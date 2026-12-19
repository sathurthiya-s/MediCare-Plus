from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from apps.models import EmergencyContact
from apps.schemas import EmergencyContactCreate

router = APIRouter(prefix="/emergency", tags=["Emergency Contacts"])


# ADD CONTACT
@router.post("/")
def add_contact(data: EmergencyContactCreate, db: Session = Depends(get_db)):

    contact = EmergencyContact(**data.dict())

    db.add(contact)
    db.commit()
    db.refresh(contact)

    return contact


# GET CONTACTS
@router.get("/{user_id}")
def get_contacts(user_id: int, db: Session = Depends(get_db)):

    return db.query(EmergencyContact)\
        .filter(EmergencyContact.user_id == user_id)\
        .order_by(EmergencyContact.priority.asc())\
        .all()