
import 'dotenv/config';
import express from 'express';
import Groq from 'groq-sdk';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = Number(process.env.PORT || 3000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.disable('x-powered-by');
app.use(express.json({ limit: '12kb' }));
app.use(express.static(__dirname));

const recentRequests = new Map();

app.post('/api/chat', async (req, res) => {
  const key = req.ip;
  const now = Date.now();
  const last = recentRequests.get(key) || 0;

  if (now - last < 1200) {
    return res.status(429).json({
      error: 'Please wait before sending another message.'
    });
  }

  recentRequests.set(key, now);

  const rawMessages = req.body?.messages;

  if (
    !Array.isArray(rawMessages) ||
    rawMessages.length === 0 ||
    rawMessages.length > 10
  ) {
    return res.status(400).json({
      error: 'Invalid chat messages.'
    });
  }

  const messages = [];

  for (const item of rawMessages) {
    if (
      !item ||
      !['user', 'assistant'].includes(item.role) ||
      typeof item.content !== 'string'
    ) {
      return res.status(400).json({
        error: 'Invalid message format.'
      });
    }

    const content = item.content.trim();

    console.log('Received message:', JSON.stringify(content));
    console.log('Message length:', content.length);

    if (content.length === 0 || content.length > 1000) {
      return res.status(400).json({
        error: 'Message must be 1–1000 characters.'
      });
    }

    messages.push({
      role: item.role,
      content
    });
  }

  if (!process.env.GROQ_API_KEY) {
    return res.status(503).json({
      error: 'Groq API key is missing.'
    });
  }

  try {
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    });

    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are Priyanshu's friendly portfolio assistant.
Reply in Hindi, Hinglish or English depending on the visitor's language.
Priyanshu is a student interested in Python, C/C++, HTML, CSS,
JavaScript, AI, web development, video editing and gaming creativity.
His project ideas are Everyday AI Assistant, Smart City Digital Twin
and Gaming Edit Lab. Do not invent personal details or achievements.
Never ask for passwords, payment details or private information.`
        },
        ...messages
      ],
      temperature: 0.7,
      max_tokens: 800
    }, {
      timeout: 30000
    });

    const reply = completion.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return res.status(502).json({
        error: 'Groq returned an empty response.'
      });
    }

    return res.json({ reply });

  } catch (error) {
    console.error('Groq request failed:', error?.message || error);

    return res.status(502).json({
      error: error?.message || 'Groq could not answer. Please try again.'
    });
  }
});

app.listen(port, () => {
  console.log(`Priyanshu Digital World is running at http://localhost:${port}`);
  console.log(
    'Groq API KEY:',
    process.env.GROQ_API_KEY ? 'FOUND' : 'NOT FOUND'
  );
});
