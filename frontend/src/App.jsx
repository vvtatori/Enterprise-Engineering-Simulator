import React, { useEffect, useState } from "react";

export default function App() {
  const [scenario, setScenario] = useState(null);
  const [opened, setOpened] = useState(false);
  const [patch, setPatch] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Get the example task when the page loads.
  useEffect(() => {
    fetch("http://localhost:8000/scenario")
      .then(response => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(setScenario)
      .catch(() => setError("Could not load the task. Make sure the backend is running."));
  }, []);

  // Send the student's proposed fix to the backend.
  async function submitFix() {
    setError("");
    setResult(null);
    try {
      const response = await fetch("http://localhost:8000/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patch })
      });
      if (!response.ok) throw new Error();
      setResult(await response.json());
    } catch {
      setError("Could not submit the fix. Check that the backend is running.");
    }
  }

  return (
    <main>
      <header>
        <h1>Enterprise Engineering Simulator</h1>
        <p>Student Engineering Training Platform</p>
        <small>Concept prototype — all evaluation results are simulated.</small>
      </header>
      {error && <p role="alert" className="error">{error}</p>}
      {!scenario && !error && <p>Loading scenario...</p>}

      {/* The dashboard only has one task for now. */}
      {scenario && !opened && (
        <section>
          <h2>Student Dashboard</h2>
          <p>Select an engineering task.</p>
          <article>
            <small>Scenario 01 · {scenario.service}</small>
            <h3>{scenario.title}</h3>
            <p>{scenario.description}</p>
            <button onClick={() => setOpened(true)}>Open Scenario</button>
          </article>
        </section>
      )}

      {/* Show the task and a box for the student's fix. */}
      {scenario && opened && (
        <section>
          <button className="secondary" onClick={() => setOpened(false)}>Back to Dashboard</button>
          <h2>{scenario.title}</h2>
          <p><strong>Service:</strong> {scenario.service}</p>
          <p><strong>Reported issue:</strong> {scenario.description}</p>
          <p><strong>Task:</strong> {scenario.task}</p>
          <label htmlFor="patch">Git patch / proposed solution</label>
          <textarea id="patch" rows="7" value={patch}
            onChange={event => { setPatch(event.target.value); setResult(null); }}
            placeholder={"Paste your proposed fix here...\n\nExample:\n- total = price\n+ total = price * quantity"} />
          <button disabled={!patch.trim()} onClick={submitFix}>Submit Fix</button>

          {/* These results are made up to show the planned workflow. */}
          {result && (
            <article aria-live="polite">
              <h3>Simulated Pipeline Results</h3>
              <p>{result.status}</p>
              {result.pipeline.map(stage => <p key={stage}>✓ {stage} — Mock</p>)}
              <h3>Feedback</h3>
              <p>{result.feedback}</p>
            </article>
          )}
        </section>
      )}
    </main>
  );
}
