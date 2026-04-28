"use client";
import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const analyze = async () => {
    setLoading(true);
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ url })
    });
    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h1>Staffing Intelligence Platform</h1>

      <div style={{ display: "flex", gap: 10 }}>
        <input
          style={{ padding: 10, width: 400 }}
          placeholder="https://company.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button onClick={analyze} disabled={!url || loading}>
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {result && (
        <div style={{ marginTop: 30 }}>
          <h2>Results</h2>
          <p><b>ATS:</b> {result.ats}</p>
          <p><b>Job Board Type:</b> {result.jobBoardType}</p>

          <h3>Deficiencies</h3>
          <ul>
            {result.deficiencies.map((d,i)=><li key={i}>{d}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}