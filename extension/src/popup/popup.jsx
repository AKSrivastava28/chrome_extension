import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

// Import UI components
import ScoreCard from "../components/ScoreCard";
import SkillGapList from "../components/SkillGapList";
import Suggestions from "../components/Suggestions";

function Popup() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Read match result from chrome storage
    chrome.storage.local.get(["match_result"], (res) => {
      setData(res.match_result || null);
    });
  }, []);

  return (
    <div style={{ padding: "15px", width: "300px", fontFamily: "Arial" }}>
      <h2 style={{ marginTop: 0 }}>AI Resume Match</h2>

      {!data && (
        <p style={{ fontSize: "14px", color: "#666" }}>
          Open a job posting to analyze.
        </p>
      )}

      {data && (
        <>
          {/* Match Score */}
          <ScoreCard score={data.score} />

          {/* Missing Skills */}
          <SkillGapList missingSkills={data.missing_skills} />

          {/* Suggestions */}
          <Suggestions suggestions={data.suggestions} />
        </>
      )}
    </div>
  );
}

// Mount React to popup DOM
const container = document.getElementById("popup-root");
const root = createRoot(container);
root.render(<Popup />);
