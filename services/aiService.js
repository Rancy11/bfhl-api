const axios = require("axios");

exports.askAI = async (question) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return "Unavailable";
    }

    const url =
      `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${apiKey}`;

    const payload = {
      contents: [
        {
          parts: [{ text: question }]
        }
      ]
    };

    const response = await axios.post(url, payload, {
      headers: {
        "Content-Type": "application/json"
      }
    });

    const answer =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!answer) return "Unknown";

    return answer.trim().split(/\s+/)[0];

  } catch (err) {
    console.error("Gemini API error:", err.response?.data || err.message);
    return "Unavailable";
  }
};
