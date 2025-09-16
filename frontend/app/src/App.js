import React, { useState, useEffect } from "react";
import axios from "axios";

const analyzeUrl = "http://localhost:8000/api/analyze/";
const historyUrl = "http://localhost:8000/api/mood_history/";

function App() {
  const [textInput, setTextInput] = useState("");
  const [manualMood, setManualMood] = useState(0);
  const [annotation, setAnnotation] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(historyUrl);
      setHistory(res.data);
    } catch (error) {
      console.error("Failed to fetch mood history", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!textInput.trim()) {
      alert("Please enter some text");
      return;
    }

    const formData = new FormData();
    formData.append("text", textInput);
    formData.append("manual_mood", manualMood);
    formData.append("annotation", annotation);

    try {
      const res = await axios.post(analyzeUrl, formData);
      setResult(res.data);
      fetchHistory();
    } catch (error) {
      console.error("Submission failed", error);
      alert("Failed to analyze mood");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h1>Harbor - AI Mood Tracker (Text Input Only)</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Enter your text:</label><br />
          <textarea
            rows="4"
            cols="50"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            required
            placeholder="Type how you feel here..."
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Manual Mood Rating (-1 to 1):</label><br />
          <input
            type="number"
            step="0.1"
            min="-1"
            max="1"
            value={manualMood}
            onChange={(e) => setManualMood(parseFloat(e.target.value))}
            required
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Annotation (optional):</label><br />
          <input
            type="text"
            value={annotation}
            onChange={(e) => setAnnotation(e.target.value)}
          />
        </div>
        <button type="submit" style={{ marginTop: 20 }}>
          Analyze Mood
        </button>
      </form>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h3>Last Analysis Result</h3>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}

      <div style={{ marginTop: 40 }}>
        <h3>Mood History</h3>
        <ul>
          {history.map((entry, idx) => (
            <li key={idx}>
              {entry.text} — {entry.sentiment} ({entry.confidence}) — Manual Mood:{" "}
              {entry.manual_mood} — Annotation: {entry.annotation || "-"}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
