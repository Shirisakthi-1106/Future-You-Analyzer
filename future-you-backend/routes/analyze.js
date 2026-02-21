const express = require('express');
const axios = require('axios');
const Session = require('../models/Session');

const router = express.Router();

// 🔹 CONFIG
const OLLAMA_URL = 'http://localhost:11434/api/chat';
const MODEL = 'llama3.2:3b';

// POST /api/analyze/reply
router.post('/reply', async (req, res) => {
  try {
    const { sessionId, userText } = req.body;

    if (!sessionId || !userText) {
      return res.status(400).json({ error: 'sessionId and userText required' });
    }

    const session = await Session.findById(sessionId);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    // 🔹 Build SMALL prompt (fast)
    const insightsText =
      session.insights.length > 0
        ? session.insights.map((i) => `- ${i}`).join('\n')
        : '- No strong risks detected.';

    const messages = [
      {
        role: 'system',
        content:
          'You are the user’s future self. Speak calmly and honestly. ' +
          'Use the insights provided. Keep responses short (2–3 sentences).'
      },
      {
        role: 'user',
        content:
          `Here are factual insights about my habits today:\n${insightsText}\n\n` +
          `I said: "${userText}"`
      }
    ];

    // 🔹 Call Ollama
    const ollamaRes = await axios.post(OLLAMA_URL, {
      model: MODEL,
      messages,
      stream: false
    });

    const reply =
      ollamaRes.data?.message?.content?.trim() ||
      'I’m reflecting on this. Small changes now matter more than intensity.';

    // 🔹 Save BOTH messages to session
    session.chatHistory.push(
      { sender: 'you', text: userText },
      { sender: 'future', text: reply }
    );

    await session.save();

    res.json({ reply });
  } catch (err) {
    console.error('LLM reply error:', err.message);
    res
      .status(500)
      .json({ error: 'Failed to generate future-you reply' });
  }
});

module.exports = router;
