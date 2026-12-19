from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps.models import EmergencyRequest
from apps.schemas import EmergencyRequestCreate, EmergencyStatusUpdate

router = APIRouter(
    prefix="/emergency-requests",   # ✅ CHANGED ONLY HERE
    tags=["Emergency Requests"]
)

# CREATE
@router.post("/")
def create_emergency(req: EmergencyRequestCreate, db: Session = Depends(get_db)):

    new_req = EmergencyRequest(
        patient_id=req.patient_id,
        emergency_type=req.emergency_type,
        description=req.description,
        priority=req.priority,
        status="PENDING"
    )

    db.add(new_req)
    db.commit()
    db.refresh(new_req)

    return new_req


# GET ALL
@router.get("/")
def get_requests(db: Session = Depends(get_db)):

    return db.query(EmergencyRequest)\
        .order_by(EmergencyRequest.id.desc())\
        .all()


# UPDATE STATUS
@router.put("/{request_id}")
def update_status(
    request_id: int,
    data: EmergencyStatusUpdate,
    db: Session = Depends(get_db)
):

    request = db.query(EmergencyRequest)\
        .filter(EmergencyRequest.id == request_id)\
        .first()

    if not request:
        return {"error": "Not found"}

    request.status = data.status

    db.commit()
    db.refresh(request)

    return {"message": "Updated successfully"}