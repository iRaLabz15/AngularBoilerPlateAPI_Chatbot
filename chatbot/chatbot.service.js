const axios = require('axios');
const config = require('config.json');

module.exports = {
    askBot
};

async function askBot(message, history = []) {
    const MODEL_NAME = "gemini-2.5-flash";
    const API_KEY = config.geminiApiKey;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;

    // Construct the payload
    // If you want context, you can pass previous messages in 'history'
    const contents = history.length > 0 ? history : [{ parts: [{ text: message }] }];

    try {
        const response = await axios.post(url, {
            contents: contents
        });

        if (response.data && response.data.candidates && response.data.candidates.length > 0) {
            return response.data.candidates[0].content.parts[0].text;
        } else {
            throw new Error("No response from Gemini.");
        }
    } catch (error) {
        console.error("Gemini API Error:", error.response ? error.response.data : error.message);
        throw new Error(error.response?.data?.error?.message || "Failed to contact FeenixBot.");
    }
}