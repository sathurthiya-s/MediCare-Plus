from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from apps.auth import router as auth_router
from apps.patient import router as patient_router
from apps.doctor import router as doctor_router
from apps import department
from apps.appointment import router as appointment_router
from apps.consultation import router as consultation_router
from apps.medical import router as medical_router
from apps.prescription import router as prescription_router
from apps.lab import router as lab_router
from apps.billing import router as billing_router
from apps.insurance import router as insurance_router
from apps.notifications import router as notification_router
from apps.dashboard import router as dashboard_router
from apps.ai_assistant import router as ai_router
from apps.reviews import router as review_router
from apps.emergency_contacts import router as emergency_router
from apps.doctor_schedule import router as doctor_schedule_router
from apps.reports import router as reports_router
from apps.audit_logs import router as audit_router
from apps.telemedicine import router as telemedicine_router
from apps.slot import router as slot_router
from apps.health_tracker import router as health_tracker_router
from apps.medicine_reminder import router as medicine_router
from apps.bed_management import router as bed_router
from apps.admission import router as admission_router
from apps import emergency
from apps import ai_health_assistant
from apps import feedback
from fastapi.staticfiles import StaticFiles




Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import routers


app.include_router(auth_router)
app.include_router(patient_router)
app.include_router(doctor_router)
app.include_router(department.router)
app.include_router(appointment_router)
app.include_router(consultation_router)
app.include_router(medical_router)
app.include_router(prescription_router)
app.include_router(lab_router)
app.include_router(billing_router)
app.include_router(insurance_router)
app.include_router(notification_router)
app.include_router(dashboard_router)
app.include_router(ai_router)
app.include_router(review_router)
app.include_router(emergency_router)
app.include_router(
    doctor_schedule_router
)
app.include_router(reports_router)
app.include_router(audit_router)
app.include_router(telemedicine_router)
app.include_router(slot_router)
app.include_router(health_tracker_router)
app.include_router(medicine_router)
app.include_router(bed_router)
app.include_router(admission_router)
app.include_router(emergency.router)
app.include_router(ai_health_assistant.router)
app.include_router(feedback.router)


    
app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)

app.mount(
    "/files",
    StaticFiles(directory="."),
    name="files"
)

@app.get("/")
def root():
    return {
        "message": "MediCare API Running"
    }