const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export const submitCandidateData = async (candidateData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/candidates`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(candidateData),
    });

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error submitting candidate data:", error);
    throw error;
  }
};

export const submitTestResults = async (candidateId, results) => {
  try {
    const response = await fetch(`${API_BASE_URL}/results`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ candidateId, ...results }),
    });

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error submitting test results:", error);
    throw error;
  }
};

export const fetchCandidateResults = async (candidateId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/results/${candidateId}`);

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching results:", error);
    throw error;
  }
};
