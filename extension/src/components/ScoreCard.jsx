import React from "react";

export default function ScoreCard({ score }) {
  const getColor = () => {
    if (score >= 80) return "#4CAF50";      // Green
    if (score >= 50) return "#FF9800";      // Orange
    return "#F44336";                        // Red
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        marginBottom: "12px",
        textAlign: "center",
      }}
    >
      <h3 style={{ margin: 0 }}>Match Score</h3>

      <h1 style={{ color: getColor(), margin: "10px 0" }}>
        {score ? `${score}%` : "—"}
      </h1>

      <p style={{ fontSize: "12px", color: "#666" }}>
        Based on skill overlap between Job Description and your resume.
      </p>
    </div>
  );
}
