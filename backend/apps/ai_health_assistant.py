from fastapi import APIRouter

router = APIRouter(prefix="/ai-health", tags=["AI Health Assistant"])


# ---------------- SYMPTOM ANALYSIS ----------------
@router.post("/symptoms")
def symptom_guidance(data: dict):

    symptoms = data.get("symptoms", [])

    # simple rule-based logic (you can upgrade later with AI/LLM)
    response = {
        "possible_conditions": [],
        "recommended_specialist": "General Physician",
        "severity": "LOW",
        "advice": ""
    }

    if "chest pain" in symptoms:
        response["possible_conditions"].append("Cardiac issue")
        response["recommended_specialist"] = "Cardiologist"
        response["severity"] = "HIGH"
        response["advice"] = "Seek immediate medical attention"

    elif "fever" in symptoms:
        response["possible_conditions"].append("Viral infection")
        response["recommended_specialist"] = "General Physician"
        response["advice"] = "Rest and hydration"

    elif "headache" in symptoms:
        response["possible_conditions"].append("Migraine / Stress")
        response["recommended_specialist"] = "Neurologist"
        response["advice"] = "Reduce screen time, rest"

    else:
        response["possible_conditions"].append("General condition")
        response["advice"] = "Consult doctor if symptoms persist"

    return response


# ---------------- HEALTH FAQ ----------------
@router.get("/faq")
def health_faq():

    return [
        {
            "question": "When should I visit a doctor?",
            "answer": "If symptoms persist more than 3 days or worsen."
        },
        {
            "question": "What is emergency symptom?",
            "answer": "Chest pain, breathing difficulty, unconsciousness."
        },
        {
            "question": "Can I self medicate?",
            "answer": "Only for mild fever or cold, otherwise consult doctor."
        }
    ]


# ---------------- DOCTOR SUGGESTION ----------------
@router.post("/doctors")
def suggest_doctors(data: dict):

    specialty = data.get("specialty", "General Physician")

    return {
        "recommended_doctors": [
            {
                "name": "Dr. John",
                "specialty": specialty,
                "rating": 4.5
            },
            {
                "name": "Dr. Sarah",
                "specialty": specialty,
                "rating": 4.7
            }
        ]
    }


# ---------------- APPOINTMENT RECOMMENDATION ----------------
@router.post("/appointments")
def appointment_recommendation(data: dict):

    urgency = data.get("urgency", "normal")

    return {
        "recommended_slot": "Tomorrow 10:00 AM" if urgency == "high" else "This week",
        "message": "Based on your symptoms, early consultation is recommended"
    }


# ---------------- MEDICATION HELP ----------------
@router.post("/medications")
def medication_help(data: dict):

    condition = data.get("condition", "")

    return {
        "general_medicines": [
            "Paracetamol",
            "Ibuprofen"
        ],
        "warning": "This is general information, not prescription"
    }