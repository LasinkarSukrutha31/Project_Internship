from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Chat(BaseModel):
    name: str
    message: str

def save_data(name, msg):
    try:
        with open("feedback.json", "r") as f:
            data = json.load(f)
    except:
        data = []

    data.append({"name": name, "command": msg})

    with open("feedback.json", "w") as f:
        json.dump(data, f, indent=2)

@app.post("/chat")
def chat(data: Chat):
    cmd = data.message.lower().strip()
    save_data(data.name, cmd)

    if cmd == "skills":
        return {
            "popup": {
                "title": "Skills – L Sukrutha",
                "content": (
                    "Programming Languages: C, Java, Python, PHP, JavaScript\n"
                    "Web: HTML, CSS, JavaScript, MERN Stack\n"
                    "Databases: MySQL, Oracle\n"
                    "AI/ML: Machine Learning, KNN, OpenCV, Regression\n"
                    "Tools: GitHub, VS Code, Docker, Kubernetes"
                )
            }
        }

    if cmd == "projects":
        return {
            "popup": {
                "title": "Projects",
                "content": (
                    "1) Online Voting System\n"
                    "- Secure voting with Aadhaar authentication\n"
                    "- Face recognition using OpenCV + KNN\n"
                    "- Voice confirmation feedback\n\n"
                    "2) Crossword Puzzle Solver (AI)\n"
                    "- CSP based AI solution\n"
                    "- Dynamic 10x10 grid\n"
                    "- Real-time validation & hints"
                )
            }
        }

    if cmd == "education":
        return {
            "popup": {
                "title": "Education",
                "content": (
                    "B.Tech CSE (2023 – Present)\n"
                    "Mahatma Gandhi Institute of Technology\n"
                    "CGPA: 8.98\n\n"
                    "Diploma CSE (2020 – 2023)\n"
                    "Government Polytechnic College\n"
                    "CGPA: 9.84\n\n"
                    "SSC: CGPA 10.0"
                )
            }
        }

    if cmd == "experience":
        return {
            "popup": {
                "title": "Experience",
                "content": (
                    "Training & Developer Intern\n"
                    "RKJ Technologies Pvt Ltd (Dec 2022 – May 2023)\n"
                    "- Python algorithms\n"
                    "- Machine Learning concepts\n"
                    "- Car Price Prediction project\n"
                    "- Debugging & optimization"
                )
            }
        }

    if cmd == "certifications":
        return {
            "popup": {
                "title": "Certifications",
                "content": (
                    "• Salesforce Virtual Internship\n"
                    "• SimpliLearn IoT Certification\n"
                    "• MERN Stack Development\n"
                    "• Smart India Hackathon Participation"
                )
            }
        }

    if cmd == "achievements":
        return {
            "popup": {
                "title": "Achievements",
                "content": (
                    "• POLYCET Rank: 507\n"
                    "• District-Level Chess Participant\n"
                    "• District-Level Essay Writing"
                )
            }
        }

    if cmd == "coding":
        return {
            "popup": {
                "title": "Competitive Programming",
                "content": (
                    "• 300+ problems on CodeChef\n"
                    "• 220+ problems on LeetCode\n"
                    "• HackerRank Badges:\n"
                    "  - Java: 5\n"
                    "  - Python: 3\n"
                    "  - SQL: 2\n"
                    "  - Problem Solving: 1"
                )
            }
        }

    if cmd == "contact":
        return {
            "popup": {
                "title": "Contact",
                "content": (
                    "📧 Email: sukruthasukulasinkar31@gmail.com\n"
                    "🔗 LinkedIn: lasinkar-sukrutha\n"
                    "📍 Location: India"
                )
            }
        }

    return {
        "reply": (
            "❌ Invalid command.\n\n"
            "Please type one of these:\n"
            "skills | projects | education | experience | certifications | achievements | coding | contact"
        )
    }
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
from datetime import datetime
import os

app = FastAPI()

# ✅ CORS (VERY IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # for internship demo
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CONTACT_FILE = "contacts.json"

class Contact(BaseModel):
    name: str
    email: str
    message: str

@app.post("/contact")
def save_contact(contact: Contact):
    data = {
        "name": contact.name,
        "email": contact.email,
        "message": contact.message,
        "time": datetime.now().isoformat()
    }

    # Create file if not exists
    if not os.path.exists(CONTACT_FILE):
        with open(CONTACT_FILE, "w") as f:
            json.dump([], f)

    # Append data
    with open(CONTACT_FILE, "r+") as f:
        contacts = json.load(f)
        contacts.append(data)
        f.seek(0)
        json.dump(contacts, f, indent=4)

    return {"status": "success", "message": "Contact saved"}