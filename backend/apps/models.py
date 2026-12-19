from sqlalchemy import Column, Date, Float, ForeignKey, Integer, String, Boolean, DateTime, Text, func
from datetime import datetime
from database import Base
from sqlalchemy.orm import relationship

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    phone = Column(String(20))
    password = Column(String(255), nullable=False)
    role = Column(String(20), default="PATIENT")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        unique=True
    )

    full_name = Column(String(200))
    gender = Column(String(50))
    age = Column(Integer)
    blood_group = Column(String(20))
    phone = Column(String(20))
    address = Column(String(500))

    created_at = Column(
        DateTime,
        server_default=func.now()
    )

    user = relationship("User")
    

class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))

    specialization = Column(String(100))
    qualification = Column(String(100))
    experience = Column(Integer)
    consultation_fee = Column(Float)

    department_id = Column(Integer, ForeignKey("departments.id"), nullable=True)

    availability_status = Column(String(20), default="AVAILABLE")


class Department(Base):

    __tablename__ = "departments"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), unique=True, nullable=False)
    description = Column(String(500), nullable=True)
class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))

    appointment_date = Column(DateTime, nullable=False)
    reason = Column(String(255))

    status = Column(String(50), default="BOOKED")
    # BOOKED | CANCELLED | RESCHEDULED | COMPLETED

    created_at = Column(DateTime, default=datetime.utcnow)
    
class Consultation(Base):
    __tablename__ = "consultations"

    id = Column(Integer, primary_key=True, index=True)

    appointment_id = Column(Integer, ForeignKey("appointments.id"))
    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))

    status = Column(String(50), default="ONGOING")  # ONGOING / COMPLETED

    notes = Column(Text, nullable=True)
    prescription = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    
class MedicalRecord(Base):
    __tablename__ = "medical_records"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))

    title = Column(String(255))
    diagnosis = Column(Text)
    treatment = Column(Text)

    report_file = Column(String(255), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    
class Prescription(Base):
    __tablename__ = "prescriptions"

    id = Column(Integer, primary_key=True, index=True)

    consultation_id = Column(Integer, ForeignKey("consultations.id"))
    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))

    medicines = Column(Text)
    instructions = Column(Text)

    created_at = Column(DateTime, default=datetime.utcnow)
    
class LabTest(Base):
    __tablename__ = "lab_tests"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))

    test_name = Column(String(255))
    status = Column(String(50), default="PENDING")  # PENDING / COMPLETED

    result_file = Column(String(255), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    
class Bill(Base):
    __tablename__ = "bills"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))

    amount = Column(Float)
    description = Column(String(255))

    status = Column(String(50), default="PENDING")  # PENDING / PAID

    created_at = Column(DateTime, default=datetime.utcnow)
class Insurance(Base):
    __tablename__ = "insurances"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    provider = Column(String(255))
    policy_number = Column(String(100))
    coverage_amount = Column(Float)
    status = Column(String(50), default="PENDING")  # PENDING / VERIFIED / REJECTED
    created_at = Column(DateTime, default=datetime.utcnow)
    
class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    title = Column(String(255))
    message = Column(String(255))
    read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, ForeignKey("users.id"))
    doctor_id = Column(Integer, ForeignKey("users.id"))

    rating = Column(Integer)
    review = Column(Text)

    created_at = Column(DateTime, default=datetime.utcnow)
    
class EmergencyContact(Base):
    __tablename__ = "emergency_contacts"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    name = Column(String(100), nullable=False)
    relationship = Column(String(50), nullable=True)

    phone = Column(String(20), nullable=False)
    alternate_phone = Column(String(20), nullable=True)

    priority = Column(Integer, default=1)

    created_at = Column(DateTime, default=datetime.utcnow)
    
class DoctorSchedule(Base):
    __tablename__ = "doctor_schedules"

    id = Column(Integer, primary_key=True, index=True)
    doctor_id = Column(Integer, ForeignKey("doctors.id"))
    day = Column(String(20))
    start_time = Column(String(20))
    end_time = Column(String(20))
    slot_duration = Column(Integer)
    is_active = Column(Boolean, default=True)
    
class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    activity = Column(String(255))
    module = Column(String(100))

    ip_address = Column(String(100))
    user_agent = Column(String(500))

    created_at = Column(DateTime, default=datetime.utcnow)
    
class TelemedicineSession(Base):
    __tablename__ = "telemedicine_sessions"

    id = Column(Integer, primary_key=True, index=True)

    appointment_id = Column(Integer, ForeignKey("appointments.id"))

    doctor_id = Column(Integer)
    patient_id = Column(Integer)

    room_name = Column(String(255))
    meeting_link = Column(String(500))

    status = Column(String(50), default="ACTIVE")

    recording_url = Column(String(500), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    
class DoctorSlot(Base):
    __tablename__ = "doctor_slots"

    id = Column(Integer, primary_key=True, index=True)

    doctor_id = Column(Integer, ForeignKey("users.id"))

    slot_date = Column(Date)

    start_time = Column(String(20))
    end_time = Column(String(20))

    status = Column(String(20), default="AVAILABLE")
    
class HealthTracker(Base):
    __tablename__ = "health_tracker"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, ForeignKey("patients.id"))

    weight = Column(Float, nullable=True)
    height = Column(Float, nullable=True)

    blood_pressure_systolic = Column(Integer, nullable=True)
    blood_pressure_diastolic = Column(Integer, nullable=True)

    sugar_level = Column(Float, nullable=True)

    recorded_at = Column(DateTime, default=datetime.utcnow)

    status = Column(String(20), default="ACTIVE")
    
class Ward(Base):
    __tablename__ = "wards"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    floor = Column(String(50))
    total_beds = Column(Integer, default=0)


class Bed(Base):
    __tablename__ = "beds"

    id = Column(Integer, primary_key=True, index=True)

    ward_id = Column(Integer, ForeignKey("wards.id"))

    bed_number = Column(String(50))

    is_occupied = Column(Boolean, default=False)


class BedAllocation(Base):
    __tablename__ = "bed_allocations"

    id = Column(Integer, primary_key=True, index=True)

    bed_id = Column(Integer, ForeignKey("beds.id"))
    patient_id = Column(Integer, ForeignKey("patients.id"))

    allocated_at = Column(DateTime, default=datetime.utcnow)

    is_active = Column(Boolean, default=True)
    
class PatientAdmission(Base):
    __tablename__ = "patient_admissions"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(
        Integer,
        ForeignKey("patients.id")
    )

    ward_id = Column(
        Integer,
        ForeignKey("wards.id")
    )

    bed_id = Column(
        Integer,
        ForeignKey("beds.id")
    )

    admission_date = Column(
        DateTime,
        default=datetime.utcnow
    )

    discharge_date = Column(
        DateTime,
        nullable=True
    )

    diagnosis = Column(String(255))

    status = Column(
        String(20),
        default="ADMITTED"
    )
    
class EmergencyRequest(Base):
    __tablename__ = "emergency_requests"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    emergency_type = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)

    priority = Column(String(20), nullable=False)   # LOW / MEDIUM / HIGH / CRITICAL
    status = Column(String(20), default="PENDING")
    
class PatientFeedback(Base):
    __tablename__ = "patient_feedback"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"), nullable=True)

    rating = Column(Integer)  # 1 to 5
    category = Column(String(50))  # service, doctor, hospital
    comment = Column(Text)

    created_at = Column(DateTime, default=datetime.utcnow)