import React from "react";

export default function Suggestions({ suggestions }) {
  if (!suggestions || suggestions.length === 0) {
    return (
      <div style={{ marginBottom: "12px" }}>
        <h3>Suggestions</h3>
        <p style={{ fontSize: "14px", color: "#666" }}>
          No suggestions available yet.
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        marginBottom: "12px",
      }}
    >
      <h3 style={{ marginTop: 0 }}>Suggestions</h3>

      <ul style={{ paddingLeft: "20px" }}>
        {suggestions.map((item, idx) => (
          <li key={idx} style={{ fontSize: "14px", marginBottom: "8px" }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
