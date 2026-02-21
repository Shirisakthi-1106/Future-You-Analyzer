const express = require('express');
const router = express.Router();
const Session = require('../models/Session');

// Create new session
router.post('/', async (req, res) => {
  const session = new Session(req.body);
  await session.save();
  res.json(session);
});

// Get all sessions
router.get('/', async (req, res) => {
  const sessions = await Session.find().sort({ createdAt: -1 });
  res.json(sessions);
});

// Get single session
router.get('/:id', async (req, res) => {
  const session = await Session.findById(req.params.id);
  res.json(session);
});

// Append chat message
router.post('/:id/chat', async (req, res) => {
  const { sender, text } = req.body;

  const session = await Session.findById(req.params.id);
  session.chatHistory.push({ sender, text });
  await session.save();

  res.json(session.chatHistory);
});

module.exports = router;
