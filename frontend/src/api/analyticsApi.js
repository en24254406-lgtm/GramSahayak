import API from "./axios";

export const trackVisit = (page) => {
  // Track visitor - fire and forget, don't wait for response
  API.post("/analytics/track-visit", { page })
    .then(() => console.log("Visit tracked"))
    .catch((err) => console.log("Visit tracking failed:", err));
};

export const getVisitorStats = () => API.get("/analytics/visitor-stats");
