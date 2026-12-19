from apps.models import AuditLog


def create_audit_log(
    db,
    user_id,
    activity,
    module,
    ip_address="127.0.0.1",
    user_agent="Browser"
):

    log = AuditLog(
        user_id=user_id,
        activity=activity,
        module=module,
        ip_address=ip_address,
        user_agent=user_agent
    )

    db.add(log)
    db.commit()