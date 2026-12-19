from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from .models import Insurance
from .schemas import InsuranceCreate
from database import get_db

router = APIRouter(prefix="/insurance", tags=["Insurance"])

# ADD INSURANCE
@router.post("/")
def add_insurance(data: InsuranceCreate, db: Session = Depends(get_db)):
    ins = Insurance(**data.dict())
    db.add(ins)
    db.commit()
    db.refresh(ins)
    return ins


# GET ALL
@router.get("/")
def get_all(db: Session = Depends(get_db)):
    return db.query(Insurance).all()


# VERIFY INSURANCE
@router.put("/{id}/verify")
def verify_insurance(id: int, db: Session = Depends(get_db)):
    ins = db.query(Insurance).filter(Insurance.id == id).first()
    ins.status = "VERIFIED"
    db.commit()
    return {"message": "Verified"}