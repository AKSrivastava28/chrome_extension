console.log("CONTENT SCRIPT LOADED:", window.location.href);

/**
 * Send message to background script
 */
function sendToBackground(type, payload) {
    chrome.runtime.sendMessage({ type, ...payload });
}

/**
 * Try extracting job description using multiple possible selectors
 */
function extractJobDescription() {
    const selectors = [
        // LinkedIn selectors (multiple fallback options)
        ".jobs-description-content__text",
        ".jobs-description__content",
        ".jobs-description",
        ".decorated-job-posting__details",
        "[data-test-description]",

        // Indeed
        "#jobDescriptionText",

        // Naukri
        ".jd-container .description"
    ];

    for (let selector of selectors) {
        const element = document.querySelector(selector);
        if (element && element.innerText.length > 50) {
            console.log("JD FOUND USING:", selector);
            return element.innerText;
        }
    }

    return null;
}

/**
 * Retry scraping until JD appears (LinkedIn loads slowly)
 */
function tryScrapeJD(attempt = 0) {
    const jd = extractJobDescription();

    if (jd) {
        console.log("JOB DESCRIPTION EXTRACTED:", jd.substring(0, 200));

        sendToBackground("JOB_DESCRIPTION_EXTRACTED", {
            job_description: jd
        });

        return; // stop retrying
    }

    if (attempt < 10) {
        console.log("JD not found, retrying...", attempt);
        setTimeout(() => tryScrapeJD(attempt + 1), 1000);
    } else {
        console.log("JD still not found. Sending fallback text.");

        sendToBackground("JOB_DESCRIPTION_EXTRACTED", {
            job_description: document.body.innerText.slice(0, 5000)
        });
    }
}

// Start the scraper after small delay
setTimeout(() => {
    tryScrapeJD();
}, 1000);
