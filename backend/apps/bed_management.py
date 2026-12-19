from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps.models import Ward, Bed, BedAllocation
from apps.models import Patient

router = APIRouter(prefix="/beds", tags=["Bed Management"])


# ================= WARDS =================
@router.get("/wards")
def get_wards(db: Session = Depends(get_db)):
    return db.query(Ward).all()


# ================= BEDS BY WARD =================
@router.get("/ward/{ward_id}")
def get_beds(ward_id: int, db: Session = Depends(get_db)):

    return db.query(Bed).filter(Bed.ward_id == ward_id).all()


# ================= ALLOCATE BED =================
@router.post("/allocate")
def allocate_bed(data: dict, db: Session = Depends(get_db)):

    bed = db.query(Bed).filter(Bed.id == data["bed_id"]).first()

    if not bed:
        raise HTTPException(status_code=404, detail="Bed not found")

    if bed.is_occupied:
        raise HTTPException(status_code=400, detail="Bed already occupied")

    allocation = BedAllocation(
        bed_id=data["bed_id"],
        patient_id=data["patient_id"]
    )

    bed.is_occupied = True

    db.add(allocation)
    db.commit()

    return {"message": "Bed allocated successfully"}


# ================= RELEASE BED =================
@router.put("/release/{allocation_id}")
def release_bed(allocation_id: int, db: Session = Depends(get_db)):

    allocation = db.query(BedAllocation).filter(
        BedAllocation.id == allocation_id
    ).first()

    if not allocation:
        raise HTTPException(status_code=404, detail="Not found")

    allocation.is_active = False

    bed = db.query(Bed).filter(Bed.id == allocation.bed_id).first()
    bed.is_occupied = False

    db.commit()

    return {"message": "Bed released successfully"}

# ================= ALL BEDS =================
@router.get("/")
def get_all_beds(
    db: Session = Depends(get_db)
):
    return db.query(Bed).all()

# ================= WARDS =================
@router.get("/wards")
def get_wards(db: Session = Depends(get_db)):
    return db.query(Ward).all()


# ================= ALL BEDS =================
@router.get("/")
def get_all_beds(
    db: Session = Depends(get_db)
):
    return db.query(Bed).all()


# ================= BEDS BY WARD =================
@router.get("/ward/{ward_id}")
def get_beds(
    ward_id: int,
    db: Session = Depends(get_db)
):
    return db.query(Bed).filter(
        Bed.ward_id == ward_id
    ).all()