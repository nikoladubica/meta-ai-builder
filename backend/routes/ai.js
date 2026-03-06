const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { generateContent } = require('../services/aiService');
const authMiddleware = require('../middleware/authMiddleware');
const { encrypt } = require('../utils/encryption');

// Get/Update AI Settings
router.get('/settings', authMiddleware, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT provider, model, api_key_encrypted FROM user_ai_settings WHERE user_id = ?', [req.user.id]);
    if (rows.length === 0) return res.json({});
    // We don't return the encrypted key for security
    const result = { ...rows[0], has_api_key: !!rows[0].api_key_encrypted };
    delete result.api_key_encrypted;
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/settings', authMiddleware, async (req, res) => {
  const { provider, model, api_key } = req.body;
  const encryptedKey = api_key ? encrypt(api_key) : null;

  try {
    const [rows] = await pool.query('SELECT id FROM user_ai_settings WHERE user_id = ?', [req.user.id]);
    if (rows.length > 0) {
      await pool.query(
        'UPDATE user_ai_settings SET provider = ?, model = ?, api_key_encrypted = COALESCE(?, api_key_encrypted) WHERE user_id = ?',
        [provider, model, encryptedKey, req.user.id]
      );
    } else {
      await pool.query(
        'INSERT INTO user_ai_settings (user_id, provider, model, api_key_encrypted) VALUES (?, ?, ?, ?)',
        [req.user.id, provider, model, encryptedKey]
      );
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate Content
router.post('/generate', authMiddleware, async (req, res) => {
  const { page_description } = req.body;

  try {
    // Get user settings
    const [settings] = await pool.query('SELECT * FROM user_ai_settings WHERE user_id = ?', [req.user.id]);
    if (settings.length === 0) {
      return res.status(400).json({ error: 'AI settings not configured. Please setup your API key.' });
    }

    const config = settings[0];
    const generated = await generateContent(config.provider, config, page_description);

    // Save generation to history
    await pool.query(
      'INSERT INTO generations (user_id, page_context_text, meta_title, meta_description, h1, body_md) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, page_description, generated.meta_title, generated.meta_description, generated.h1, generated.body_md]
    );

    res.json(generated);
  } catch (error) {
    console.error('Generation Error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
