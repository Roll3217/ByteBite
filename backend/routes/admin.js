// Admin Routes
// Routes: /api/admin/*
// All admin routes require admin authentication

const express = require('express');
const router = express.Router();
const { verifyAuth, isAdmin } = require('../middleware/authMiddleware');
const adminController = require('../controllers/adminController');

// All admin routes require admin role
router.use(verifyAuth, isAdmin);

// GET /api/admin/dashboard - Get dashboard statistics
router.get('/dashboard', adminController.getDashboard);

// GET /api/admin/orders - Get all orders (admin view)
router.get('/orders', adminController.getAllOrders);

// GET /api/admin/users - Get all users
router.get('/users', adminController.getAllUsers);

// GET /api/admin/sales-report - Get sales report
router.get('/sales-report', adminController.getSalesReport);

module.exports = router;
