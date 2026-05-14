const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// Register User
router.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, email, password, preferredLanguage = 'en' } = req.body;

    // Validate input
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Generate token (in production, would save user to DB first)
    const token = jwt.sign(
      { userId: 1, email, role: 'traveler' },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: 1,
        email,
        firstName,
        lastName,
        role: 'traveler'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login User
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Verify credentials (in production, would query database)
    const token = jwt.sign(
      { userId: 1, email, role: 'traveler' },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      token,
      user: {
        id: 1,
        email,
        firstName: 'John',
        lastName: 'Doe',
        role: 'traveler'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Logout (client-side token invalidation)
router.post('/logout', (req, res) => {
  res.json({ message: 'Logout successful' });
});

// Refresh Token
router.post('/refresh', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key', { ignoreExpiration: true });
    const newToken = jwt.sign(
      { userId: decoded.userId, email: decoded.email, role: decoded.role },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({ token: newToken });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

module.exports = router;




