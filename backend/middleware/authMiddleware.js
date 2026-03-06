const jose = require('jose');
const pool = require('../config/db');
require('dotenv').config();

const STACK_PROJECT_ID = process.env.STACK_PROJECT_ID;

const authMiddleware = async (req, res, next) => {
  const token = req.headers['x-stack-access-token'];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const JWKS = jose.createRemoteJWKSet(
      new URL(`https://api.stack-auth.com/api/v1/projects/${STACK_PROJECT_ID}/.well-known/jwks.json`)
    );

    const { payload } = await jose.jwtVerify(token, JWKS);

    // User data from payload
    const stackAuthId = payload.sub;
    const email = payload.email;

    // Ensure user exists in our DB
    let [rows] = await pool.query('SELECT id FROM users WHERE stack_auth_id = ?', [stackAuthId]);

    console.log("rows: ", rows);

    let userId;
    if (rows.length === 0) {
      const [result] = await pool.query('INSERT INTO users (stack_auth_id, email) VALUES (?, ?)', [stackAuthId, email]);
      userId = result.insertId;
    } else {
      userId = rows[0].id;
    }

    req.user = { id: userId, stackAuthId, email };
    next();
  } catch (error) {
    console.error('Auth error:', error);
    res.status(401).json({ error: 'Invalid token' });
  }
};

module.exports = authMiddleware;
