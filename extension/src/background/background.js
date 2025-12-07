// Background script: listens for scraped JD and calls FastAPI backend

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "JOB_DESCRIPTION_EXTRACTED") {
    handleJobDescription(msg.payload);
  }

  // Must return true if we want to respond asynchronously (not used here)
  return false;
});

async function handleJobDescription(payload) {
  try {
    const jobDescription = payload.job_description || "";

    // Get resume text from chrome storage (you'll set this from a UI later)
    chrome.storage.local.get(["resume_text"], async (res) => {
      const resumeText = res.resume_text || "";

      if (!resumeText) {
        console.warn("No resume_text found in storage. Skipping backend call.");
        chrome.storage.local.set({
          match_result: {
            score: 0,
            missing_skills: [],
            jd_skills: [],
            resume_skills: [],
            suggestions: [
              "No resume uploaded yet. Please add your resume text in the extension settings or popup to get a proper match score."
            ]
          }
        });
        return;
      }

      // Call FastAPI backend
      try {
        const response = await fetch("http://127.0.0.1:8000/api/match-score", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            job_description: jobDescription,
            resume_text: resumeText
          })
        });

        if (!response.ok) {
          console.error("Backend error:", response.status);
          return;
        }

        const data = await response.json();

        // Store the result for popup to read
        chrome.storage.local.set({ match_result: data }, () => {
          console.log("Match result stored:", data);
        });
      } catch (err) {
        console.error("Error calling backend:", err);
      }
    });
  } catch (e) {
    console.error("Error in handleJobDescription:", e);
  }
}
