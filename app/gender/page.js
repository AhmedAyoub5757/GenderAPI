"use client";
import { useState } from "react";
// import "./Gender.css";

export default function GenderPredictor() {
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch(`https://api.genderize.io?name=${name}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Error fetching:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="gender-container">
      <h1 className="gender-title">Predict Gender</h1>

      <form onSubmit={handleSubmit} className="gender-form">
        <input
          type="text"
          placeholder="Enter a name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="gender-input"
        />
        <button type="submit" className="gender-btn">
          Predict
        </button>
      </form>

      {loading && <p className="loading">Loading...</p>}

      {result && (
        <div className="result-card">
          <p><strong>Name:</strong> {result.name}</p>
          <p><strong>Gender:</strong> {result.gender || "Not found"}</p>
          <p><strong>Probability:</strong> {(result.probability * 100).toFixed(1)}%</p>
          <p><strong>Count:</strong> {result.count} samples</p>
        </div>
      )}
    </div>
  );
}
