from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from apps.models import AuditLog

router = APIRouter(
    prefix="/audit-logs",
    tags=["Audit Logs"]
)


@router.get("/")
def get_logs(
    db: Session = Depends(get_db)
):

    logs = (
        db.query(AuditLog)
        .order_by(AuditLog.id.desc())
        .all()
    )

    return logs


@router.get("/summary")
def audit_summary(
    db: Session = Depends(get_db)
):

    return {
        "total_logs": db.query(AuditLog).count()
    }