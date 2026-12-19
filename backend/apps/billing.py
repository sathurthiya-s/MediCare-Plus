from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps.models import Bill
from apps.schemas import BillCreate
from apps.auth import get_current_user
from apps.notification_service import create_notification
from apps.audit_service import create_audit_log

router = APIRouter(prefix="/billing", tags=["Billing"])


# ================= CREATE BILL =================
@router.post("/")
def create_bill(
    data: BillCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role not in ["DOCTOR", "ADMIN"]:
        raise HTTPException(
            status_code=403,
            detail="Not allowed"
        )

    bill = Bill(
        patient_id=data.patient_id,
        doctor_id=current_user.id,
        amount=data.amount,
        description=data.description,
        status="PENDING"
    )

    db.add(bill)
    db.commit()
    db.refresh(bill)

    # 📝 AUDIT LOG
    create_audit_log(
        db=db,
        user_id=current_user.id,
        activity="Generated Bill",
        module="Billing"
    )

    # 🔔 NOTIFICATION (BILL CREATED)
    create_notification(
        db,
        user_id=bill.patient_id,
        title="New Bill Generated",
        message=f"A bill of ₹{bill.amount} has been generated"
    )

    return bill


# ================= GET BILLS =================
@router.get("/")
def get_bills(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role == "PATIENT":
        return db.query(Bill).filter(Bill.patient_id == current_user.id).all()

    return db.query(Bill).all()


# ================= MARK PAID =================
@router.put("/{id}/pay")
def pay_bill(
    id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    bill = db.query(Bill).filter(Bill.id == id).first()

    if not bill:
        raise HTTPException(status_code=404, detail="Bill not found")

    bill.status = "PAID"
    db.commit()

    # 🔔 NOTIFICATION (PAYMENT SUCCESS)
    create_notification(
        db,
        user_id=bill.patient_id,
        title="Payment Successful",
        message=f"Payment of ₹{bill.amount} completed successfully"
    )

    return {"message": "Payment successful"}