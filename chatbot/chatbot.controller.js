const express = require('express');
const router = express.Router();
const authorize = require('_middleware/authorize');
const chatbotService = require('./chatbot.service');

// Routes
router.post('/ask', authorize(), ask); // Protected route: User must be logged in

module.exports = router;

function ask(req, res, next) {
    const { message, history } = req.body;
    
    if (!message) {
        return res.status(400).json({ message: "Message is required" });
    }

    chatbotService.askBot(message, history)
        .then(reply => res.json({ reply }))
        .catch(next);
}