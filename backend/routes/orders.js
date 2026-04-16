// Order Routes
// Routes: /api/orders/*
// All order routes require authentication

const express = require('express');
const router = express.Router();
const { verifyAuth, isAdmin } = require('../middleware/authMiddleware');
const orderController = require('../controllers/orderController');

// All order routes require user to be authenticated
router.use(verifyAuth);

// POST /api/orders - Place new order
router.post('/', orderController.placeOrder);

// GET /api/orders - Get user's orders
router.get('/', orderController.getMyOrders);

// GET /api/orders/:orderId - Get order details
router.get('/:orderId', orderController.getOrder);

// PUT /api/orders/:orderId/status - Update order status (admin only)
router.put('/:orderId/status', isAdmin, orderController.updateOrderStatus);

// DELETE /api/orders/:orderId - Cancel order
router.delete('/:orderId', orderController.cancelOrder);

module.exports = router;
