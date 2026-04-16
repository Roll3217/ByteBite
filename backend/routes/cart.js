// Cart Routes
// Routes: /api/cart/*
// All cart routes require authentication

const express = require('express');
const router = express.Router();
const { verifyAuth } = require('../middleware/authMiddleware');
const cartController = require('../controllers/cartController');

// All cart routes require user to be authenticated
router.use(verifyAuth);

// GET /api/cart - Get user's cart
router.get('/', cartController.getCart);

// GET /api/cart/total - Get cart total
router.get('/total', cartController.getCartTotal);

// POST /api/cart - Add item to cart
router.post('/', cartController.addToCart);

// PUT /api/cart/:cartId - Update item quantity
router.put('/:cartId', cartController.updateQuantity);

// DELETE /api/cart/:cartId - Remove item from cart
router.delete('/:cartId', cartController.removeFromCart);

// DELETE /api/cart - Clear entire cart
router.delete('/', cartController.clearCart);

module.exports = router;
