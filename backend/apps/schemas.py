from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, EmailStr

class RegisterSchema(BaseModel):
    full_name: str
    email: EmailStr
    phone: str
    password: str
    role: str

class LoginSchema(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str

class UserResponse(BaseModel):
    id: int
    full_name: str
    email: str
    role: str

    class Config:
        from_attributes = True
        
class PatientCreate(BaseModel):
    full_name: str
    gender: str
    age: int
    blood_group: str
    phone: str
    address: str
    
class PatientUpdate(BaseModel):
    full_name: Optional[str] = None
    gender: Optional[str] = None
    age: Optional[int] = None
    blood_group: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    
class DoctorCreate(BaseModel):
    specialization: str
    qualification: str
    experience: int
    consultation_fee: float
    availability_status: str = "AVAILABLE"


class DoctorUpdate(BaseModel):
    specialization: Optional[str] = None
    qualification: Optional[str] = None
    experience: Optional[int] = None
    consultation_fee: Optional[float] = None
    availability_status: Optional[str] = None
    
class DepartmentCreate(BaseModel):
    name: str
    description: Optional[str] = None
    
class AppointmentBase(BaseModel):
   doctor_id: int
   slot_id: int
   reason: str | None = None


class AppointmentCreate(AppointmentBase):
    pass


class AppointmentUpdate(BaseModel):
    appointment_date: Optional[datetime] = None
    reason: Optional[str] = None
    status: Optional[str] = None


class AppointmentOut(AppointmentBase):
    id: int
    patient_id: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
        
class ConsultationCreate(BaseModel):
    appointment_id: int


class ConsultationUpdate(BaseModel):
    notes: Optional[str] = None
    prescription: Optional[str] = None
    status: Optional[str] = None


class ConsultationOut(BaseModel):
    id: int
    appointment_id: int
    patient_id: int
    doctor_id: int
    status: str
    notes: Optional[str]
    prescription: Optional[str]

    class Config:
        from_attributes = True
        
class MedicalRecordCreate(BaseModel):
    patient_id: int
    title: str
    diagnosis: str
    treatment: str


class MedicalRecordOut(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    title: str
    diagnosis: str
    treatment: str
    report_file: Optional[str]

    class Config:
        from_attributes = True
        
class PrescriptionCreate(BaseModel):
    consultation_id: int
    medicines: str
    instructions: str


class PrescriptionOut(BaseModel):
    id: int
    consultation_id: int
    patient_id: int
    doctor_id: int
    medicines: str
    instructions: str

    class Config:
        from_attributes = True
        
class LabTestCreate(BaseModel):
    patient_id: int
    test_name: str


class LabTestOut(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    test_name: str
    status: str
    result_file: str | None

    class Config:
        from_attributes = True
        
class BillCreate(BaseModel):
    patient_id: int
    amount: float
    description: str


class BillOut(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    amount: float
    description: str
    status: str

    class Config:
        from_attributes = True
        
class InsuranceCreate(BaseModel):
    patient_id: int
    provider: str
    policy_number: str
    coverage_amount: float


class InsuranceResponse(BaseModel):
    id: int
    patient_id: int
    provider: str
    policy_number: str
    coverage_amount: float
    status: str

    class Config:
        orm_mode = True
        
class ReviewCreate(BaseModel):
    doctor_id: int
    rating: int
    review: str


class ReviewResponse(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    rating: int
    review: str
    created_at: datetime

    class Config:
        from_attributes = True
        
class EmergencyContactBase(BaseModel):
    user_id: int
    name: str
    relationship: Optional[str] = None
    phone: str
    alternate_phone: Optional[str] = None
    priority: Optional[int] = 1


class EmergencyContactCreate(EmergencyContactBase):
    pass


class EmergencyContactResponse(EmergencyContactBase):
    id: int

    class Config:
        orm_mode = True
        
class DoctorScheduleCreate(BaseModel):
    doctor_id: int
    day: str
    start_time: str
    end_time: str
    slot_duration: int

class DoctorScheduleUpdate(BaseModel):
    day: str | None = None
    start_time: str | None = None
    end_time: str | None = None
    slot_duration: int | None = None
    is_active: bool | None = None
    
class TelemedicineSessionCreate(BaseModel):
    appointment_id: int


class TelemedicineSessionOut(BaseModel):
    id: int
    appointment_id: int
    doctor_id: int
    patient_id: int
    room_name: str
    meeting_link: str
    status: str

    class Config:
        from_attributes = True
        
class SlotCreate(BaseModel):
    doctor_id: int
    slot_date: date
    start_time: str
    end_time: str
    
class HealthTrackerCreate(BaseModel):
    patient_id: int
    weight: float | None = None
    height: float | None = None
    blood_pressure_systolic: int | None = None
    blood_pressure_diastolic: int | None = None
    sugar_level: float | None = None


class HealthTrackerOut(BaseModel):
    id: int
    patient_id: int
    weight: float | None
    height: float | None
    blood_pressure_systolic: int | None
    blood_pressure_diastolic: int | None
    sugar_level: float | None
    created_at: datetime

    class Config:
        from_attributes = True
        
class AdmissionCreate(BaseModel):
    patient_id: int
    ward_id: int
    bed_id: int
    diagnosis: str


class DischargeSchema(BaseModel):
    discharge_summary: str
    
class EmergencyRequestCreate(BaseModel):
    patient_id: int
    emergency_type: str
    description: str
    priority: str  # MUST be string

class EmergencyStatusUpdate(BaseModel):
    status: str
    
class FeedbackCreate(BaseModel):
    patient_id: int
    doctor_id: int | None = None
    rating: int
    category: str
    comment: str


class FeedbackOut(BaseModel):
    id: int
    patient_id: int
    doctor_id: int | None
    rating: int
    category: str
    comment: str
    created_at: datetime

    class Config:
        from_attributes = True