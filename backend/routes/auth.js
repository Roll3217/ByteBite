// Authentication Routes
// Routes: /api/auth/*

const express = require('express');
const router = express.Router();
const { verifyAuth } = require('../middleware/authMiddleware');
const authController = require('../controllers/authController');

// Public Routes
// POST /api/auth/signup - User registration
router.post('/signup', authController.signup);

// POST /api/auth/login - User login
router.post('/login', authController.login);

// Protected Routes (require JWT token)
// GET /api/auth/profile - Get current user profile
router.get('/profile', verifyAuth, authController.getProfile);

// PUT /api/auth/profile - Update user profile
router.put('/profile', verifyAuth, authController.updateProfile);

module.exports = router;
