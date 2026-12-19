from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
import shutil
import os

from database import get_db
from apps.models import LabTest
from apps.schemas import LabTestCreate
from apps.auth import get_current_user
from apps.notification_service import create_notification

router = APIRouter(prefix="/labs", tags=["Lab Tests"])


# ================= REQUEST TEST =================
@router.post("/")
def request_test(
    data: LabTestCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role != "DOCTOR":
        raise HTTPException(status_code=403, detail="Only doctors can request tests")

    lab = LabTest(
        patient_id=data.patient_id,
        doctor_id=current_user.id,
        test_name=data.test_name,
        status="PENDING"
    )

    db.add(lab)
    db.commit()
    db.refresh(lab)

    # 🔔 NOTIFICATION (TEST REQUESTED)
    create_notification(
        db,
        user_id=data.patient_id,
        title="Lab Test Requested",
        message=f"Your doctor requested: {data.test_name}"
    )

    return lab


# ================= UPLOAD RESULT =================
@router.post("/{id}/upload")
def upload_result(
    id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role not in ["DOCTOR", "ADMIN"]:
        raise HTTPException(status_code=403, detail="Not allowed")

    lab = db.query(LabTest).filter(LabTest.id == id).first()

    if not lab:
        raise HTTPException(status_code=404, detail="Test not found")

    # safer filename (prevents overwrite issues)
    file_path = f"lab_{id}_{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    lab.result_file = file_path
    lab.status = "COMPLETED"

    db.commit()

    # 🔔 NOTIFICATION (RESULT READY)
    create_notification(
        db,
        user_id=lab.patient_id,
        title="Test Result Ready",
        message=f"Your {lab.test_name} report is ready"
    )

    return {"message": "Result uploaded successfully"}


# ================= GET TESTS =================
@router.get("/")
def get_tests(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role == "PATIENT":
        return db.query(LabTest).filter(LabTest.patient_id == current_user.id).all()

    return db.query(LabTest).all()