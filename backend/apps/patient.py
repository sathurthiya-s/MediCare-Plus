from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from jose import jwt

from apps.models import Patient
from database import get_db
from config import settings

from apps.schemas import PatientCreate, PatientUpdate

from fastapi.security import OAuth2PasswordBearer

router = APIRouter(
    prefix="/patients",
    tags=["Patients"]
)

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="auth/login"
)


def get_user_id(token):

    payload = jwt.decode(
        token,
        settings.SECRET_KEY,
        algorithms=[settings.ALGORITHM]
    )

    return int(payload["sub"])


@router.post("/")
def create_patient(
    data: PatientCreate,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):

    user_id = get_user_id(token)

    existing = db.query(Patient).filter(
        Patient.user_id == user_id
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Profile already exists"
        )

    patient = Patient(
        user_id=user_id,
        full_name=data.full_name,
        gender=data.gender,
        age=data.age,
        blood_group=data.blood_group,
        phone=data.phone,
        address=data.address
    )

    db.add(patient)
    db.commit()
    db.refresh(patient)

    return patient


@router.get("/me")
def get_profile(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):

    user_id = get_user_id(token)

    patient = db.query(Patient).filter(
        Patient.user_id == user_id
    ).first()

    return patient


@router.put("/me")
def update_profile(
    data: PatientUpdate,
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):

    user_id = get_user_id(token)

    patient = db.query(Patient).filter(
        Patient.user_id == user_id
    ).first()

    if not patient:
        raise HTTPException(
            status_code=404,
            detail="Profile not found"
        )

    for key, value in data.dict(
        exclude_unset=True
    ).items():

        setattr(
            patient,
            key,
            value
        )

    db.commit()

    return {
        "message":
        "Profile updated successfully"
    }
    
@router.get("/")
def get_all_patients(db: Session = Depends(get_db)):
    patients = db.query(Patient).all()
    return patients

@router.get("/list")
def get_all_patients(
    db: Session = Depends(get_db)
):
    patients = db.query(Patient).all()

    return patients