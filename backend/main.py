from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="EES Prototype")

# Allow the local React page to talk to the backend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# One example task for the student.
scenario = {
    "id": 1,
    "title": "Fix Checkout Calculation",
    "service": "shop-api",
    "description": "Customers are being charged the wrong total when they purchase multiple items.",
    "task": "Investigate the calculation and submit a proposed fix."
}

class Submission(BaseModel):
    patch: str

# Send the example task to the frontend.
@app.get("/scenario")
def get_scenario():
    return scenario

# Accept the student's text and return pretend results.
# Nothing is tested or executed yet.
@app.post("/submit")
def submit_fix(submission: Submission):
    return {
        "status": "COMPLETED (Mock)",
        "pipeline": ["Preparing", "Building", "Testing", "Staging Gate", "Evaluating"],
        "feedback": "Mock result: submission received. No real tests were performed."
    }
