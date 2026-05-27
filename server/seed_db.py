from pymongo import MongoClient
import os
from dotenv import load_dotenv
from datetime import datetime, timedelta
from bson.objectid import ObjectId

load_dotenv()

def seed_db():
    client = MongoClient(os.getenv("MONGO_URI"))
    db = client.get_default_database()
    
    # Drop existing collections to start fresh
    db.patients.drop()
    db.doctors.drop()
    db.treatments.drop()
    db.shifts.drop()
    db.professionals.drop()
    db.applications.drop()
    
    # 1. Patients
    patient1 = {
        "_id": ObjectId("69372bb371c0d8c149fe71c8"),
        "name": "John Doe",
        "age": 45,
        "gender": "Male",
        "condition": "Type 2 Diabetes",
        "history": [],
        "medications": []
    }
    db.patients.insert_one(patient1)
    print(f"Inserted Patient")
    
    # 2. Doctors
    doc1 = {
        "_id": ObjectId("69372bb371c0d8c149fe71c9"),
        "name": "Dr. Sarah Smith",
        "specialty": "Endocrinologist",
        "hospital": "City General",
        "role": "Doctor"
    }
    doc2 = {
        "_id": ObjectId("69372bb371c0d8c149fe71ca"),
        "name": "Dr. James Wilson",
        "specialty": "Cardiologist",
        "hospital": "City General",
        "role": "Doctor"
    }
    db.doctors.insert_many([doc1, doc2])
    print(f"Inserted Doctors")

    
    # 3. Treatments/Timeline Events
    treatments = [
        {
            "patient_id": patient1["_id"],
            "doctor_id": doc1["_id"],
            "type": "Consultation",
            "date": datetime.now() - timedelta(days=10),
            "notes": "Patient reported high blood sugar levels.",
            "prescription": "Metformin 500mg",
            "description": "Routine Checkup"
        },
        {
            "patient_id": patient1["_id"],
            "doctor_id": doc1["_id"],
            "type": "Lab Result",
            "date": datetime.now() - timedelta(days=9),
            "notes": "HbA1c test conducted.",
            "result": "7.5%",
            "description": "Blood Test: HbA1c"
        },
        {
            "patient_id": patient1["_id"],
            "doctor_id": doc1["_id"],
            "type": "Medication",
            "date": datetime.now() - timedelta(days=5),
            "notes": "Prescribed new dosage.",
            "description": "Started Insulin Therapy"
        }
    ]
    db.treatments.insert_many(treatments)
    print("Inserted Treatments")

    # 4. Shifts (Module 2 Enhanced)
    cities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai"]
    hospitals = [
        {"name": "Apollo Hospital", "rating": 4.8, "verified": True},
        {"name": "Fortis Healthcare", "rating": 4.5, "verified": True},
        {"name": "Max Super Speciality", "rating": 4.7, "verified": True},
        {"name": "City General", "rating": 3.9, "verified": False},
        {"name": "AIIMS", "rating": 5.0, "verified": True}
    ]
    
    shifts = []
    
    # Generate 15 Realistic Shifts
    base_date = datetime.now()
    
    descriptions = [
        "Urgent requirement for ICU night shift. Must handle ventilator patients.",
        "General ward day shift. Standard patient care duties.",
        "Emergency Room triage support needed immediately.",
        "Pediatric ward weekend cover. Experience with infants preferred.",
        "Surgical assistance for orthopedic procedures."
    ]

    for i in range(15):
        hosp = hospitals[i % len(hospitals)]
        city = cities[i % len(cities)]
        is_urgent = (i % 3 == 0) # Every 3rd is urgent
        
        shift = {
            "hospital": hosp["name"],
            "rating": hosp["rating"],
            "verified_hospital": hosp["verified"],
            "location": f"{city}, India",
            "distance": f"{2 + i * 1.5:.1f}", # Mock distance
            "role": "Registered Nurse" if i % 2 == 0 else "Specialist",
            "department": ["ICU", "ER", "Pediatrics", "Surgery", "General Ward"][i % 5],
            "start_time": base_date + timedelta(days=i, hours=8),
            "duration": 12 if i % 2 == 0 else 8,
            "rate": 2500 if i % 2 == 0 else 1500, # INR per hour mock
            "total_pay": (2500 * 12) if i % 2 == 0 else (1500 * 8),
            "currency": "INR",
            "urgent": is_urgent,
            "description": descriptions[i % 5],
            "requirements": ["B.Sc Nursing", "2+ Years Exp", "ACLS"],
            "benefits": ["Meals", "Transport"] if i % 2 == 0 else ["Meals"],
            "spots_total": 5,
            "spots_filled": i % 4,
            "status": "Open"
        }
        shifts.append(shift)
    
    db.shifts.insert_many(shifts)
    print(f"Inserted {len(shifts)} Realistic Shifts")

    # 5. Professionals
    prof1 = {
        "_id": ObjectId("69372bb371c0d8c149fe71cb"),
        "name": "Nurse Jackie",
        "role": "Registered Nurse",
        "specialties": ["ER", "ICU"],
        "rating": 4.8,
        "verified": True,
        "completed_shifts": 142,
        "badges": ["Top Rated", "Reliable"]
    }
    db.professionals.insert_one(prof1)
    print("Inserted Professionals")

if __name__ == "__main__":
    seed_db()
