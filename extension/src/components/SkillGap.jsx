import React from "react";

export default function SkillGapList({ missingSkills }) {
  if (!missingSkills || missingSkills.length === 0) {
    return (
      <div style={{ marginBottom: "12px" }}>
        <h3>Missing Skills</h3>
        <p style={{ color: "green", fontSize: "14px" }}>
          No major skill gaps! 🎉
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
      <h3 style={{ marginTop: 0 }}>Missing Skills</h3>
      <ul style={{ paddingLeft: "20px" }}>
        {missingSkills.map((skill, idx) => (
          <li key={idx} style={{ fontSize: "14px" }}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
