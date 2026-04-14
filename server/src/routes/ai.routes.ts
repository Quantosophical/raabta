import { Router } from 'express';

const router = Router();

// Mock AI Chat Endpoint
router.post('/chat', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // MOCK: Streamed response would happen here via Claude SDK
  res.status(200).json({
    reply: `Waqt AI (Mocked): I understood you asked "${message}". How can I assist you with professional services in Kashmir today?`
  });
});

export default router;
