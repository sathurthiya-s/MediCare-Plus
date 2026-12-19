from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(
    prefix="/ai",
    tags=["AI Assistant"]
)

class ChatRequest(BaseModel):
    message: str


@router.post("/chat")
def ai_chat(data: ChatRequest):

    msg = data.message.lower()

    # Appointment Help
    if "appointment" in msg:
        return {
            "reply": """
You can book appointments from:

Patient Dashboard
→ Appointments
→ Book Appointment
"""
        }

    # Doctor Recommendation
    elif "heart" in msg:
        return {
            "reply": """
Recommended Department:
❤️ Cardiology

Please consult a Cardiologist.
"""
        }

    elif "brain" in msg:
        return {
            "reply": """
Recommended Department:
🧠 Neurology

Please consult a Neurologist.
"""
        }

    # FAQ
    elif "timing" in msg:
        return {
            "reply": """
Hospital Timing:

Monday - Saturday
8:00 AM - 8:00 PM
"""
        }

    elif "location" in msg:
        return {
            "reply": """
Hospital Location:

MediCare Plus
Chennai, Tamil Nadu
"""
        }

    elif "contact" in msg:
        return {
            "reply": """
Hospital Contact:

+91 9876543210
support@medicareplus.com
"""
        }

    return {
        "reply": """
Hello 👋

I can help you with:

• Appointment Assistance
• Doctor Recommendations
• FAQ Support
• Hospital Information

How may I assist you today?
"""
    }