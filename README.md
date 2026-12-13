# Enterprise Engineering Simulator (EES) — Minimal Prototype

This is a small concept demonstration, not the finished project. It uses Python/FastAPI and React/JavaScript with HTML and CSS. One hardcoded maintenance scenario accepts a student's proposed fix and returns mock pipeline results. No submitted code is executed.

## Requirements

- Python 3.12 (recommended)
- Node.js 20 or 22 LTS (22 recommended) and npm

## Run locally

Extract the ZIP and open the `ees-prototype` folder in VS Code.

### Terminal 1 — Backend

```sh
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

If your system uses `python3` instead of `python`, substitute that command.

### Terminal 2 — Frontend

Open a new terminal at the `ees-prototype` folder.

```sh
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser. Keep both terminals running.

## Demonstration

1. Open the scenario on the dashboard.
2. Read the reported checkout issue.
3. Paste any example text, such as:

```diff
- total = price
+ total = price * quantity
```

4. Click Submit Fix to show the simulated pipeline and feedback.

## Not implemented yet

Authentication, databases, Git patch validation, actual shop-api execution, Docker, real tests, deployment and live pipeline updates are outside this prototype. The backend returns the same mock result for every submission. The frontend and backend do communicate through HTTP.
# Enterprise-Engineering-Simulator
