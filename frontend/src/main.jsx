import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const API_URL = "http://127.0.0.1:8000/generate";

function App() {
  const [rawText, setRawText] = useState("");
  const [sectionType, setSectionType] = useState("project");
  const [tone, setTone] = useState("impactful");
  const [bullets, setBullets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateBullets() {
    setLoading(true);
    setError("");
    setBullets([]);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          raw_text: rawText,
          section_type: sectionType,
          tone
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Something went wrong.");
      }

      setBullets(data.bullets || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function copyBullets() {
    const text = bullets.map((bullet) => `• ${bullet}`).join("\n");
    navigator.clipboard.writeText(text);
  }

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">CS Resume Project</p>
        <h1>AI Resume Builder</h1>
        <p className="subtitle">
          Turn rough project notes into polished, ATS-friendly resume bullets.
        </p>
      </section>

      <section className="card">
        <label htmlFor="notes">Your rough notes</label>
        <textarea
          id="notes"
          value={rawText}
          onChange={(event) => setRawText(event.target.value)}
          placeholder="Example: Built a Python app that analyzes spending from CSV files and shows charts using React and FastAPI..."
        />

        <div className="controls">
          <div>
            <label htmlFor="section">Section</label>
            <select
              id="section"
              value={sectionType}
              onChange={(event) => setSectionType(event.target.value)}
            >
              <option value="project">Project</option>
              <option value="experience">Experience</option>
              <option value="leadership">Leadership</option>
              <option value="skills">Skills</option>
            </select>
          </div>

          <div>
            <label htmlFor="tone">Tone</label>
            <select
              id="tone"
              value={tone}
              onChange={(event) => setTone(event.target.value)}
            >
              <option value="impactful">Impactful</option>
              <option value="technical">Technical</option>
              <option value="concise">Concise</option>
            </select>
          </div>
        </div>

        <button
          onClick={generateBullets}
          disabled={loading || rawText.trim().length < 10}
        >
          {loading ? "Generating..." : "Generate Resume Bullets"}
        </button>

        {error && <p className="error">{error}</p>}
      </section>

      {bullets.length > 0 && (
        <section className="card results">
          <div className="resultsHeader">
            <h2>Generated Bullets</h2>
            <button className="secondary" onClick={copyBullets}>
              Copy
            </button>
          </div>

          <ul>
            {bullets.map((bullet, index) => (
              <li key={index}>{bullet}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
