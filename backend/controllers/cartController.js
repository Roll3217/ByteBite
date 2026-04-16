// Cart Controller
// Handles shopping cart operations

const Cart = require('../models/Cart');
const Food = require('../models/Food');

// Add to Cart
const addToCart = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { foodId, quantity } = req.body;

    // Validate input
    if (!foodId || !quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid food ID and quantity are required'
      });
    }

    // Check if food exists
    const food = await Food.getFoodById(foodId);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    await Cart.addToCart(userId, foodId, quantity);

    return res.status(200).json({
      success: true,
      message: 'Item added to cart successfully'
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to add item to cart'
    });
  }
};

// Get Cart
const getCart = async (req, res) => {
  try {
    const userId = req.user.userId;

    const cartItems = await Cart.getCart(userId);
    
    // Calculate total
    const total = cartItems.reduce((sum, item) => sum + item.itemTotal, 0);

    return res.status(200).json({
      success: true,
      cartItems,
      total: parseFloat(total).toFixed(2),
      count: cartItems.length
    });
  } catch (error) {
    console.error('Get cart error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch cart'
    });
  }
};

// Update Cart Item Quantity
const updateQuantity = async (req, res) => {
  try {
    const { cartId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid quantity is required'
      });
    }

    await Cart.updateCartQuantity(cartId, quantity);

    return res.status(200).json({
      success: true,
      message: 'Cart updated successfully'
    });
  } catch (error) {
    console.error('Update quantity error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update cart'
    });
  }
};

// Remove from Cart
const removeFromCart = async (req, res) => {
  try {
    const { cartId } = req.params;

    await Cart.removeFromCart(cartId);

    return res.status(200).json({
      success: true,
      message: 'Item removed from cart'
    });
  } catch (error) {
    console.error('Remove from cart error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to remove item from cart'
    });
  }
};

// Clear Cart
const clearCart = async (req, res) => {
  try {
    const userId = req.user.userId;

    await Cart.clearCart(userId);

    return res.status(200).json({
      success: true,
      message: 'Cart cleared successfully'
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to clear cart'
    });
  }
};

// Get Cart Total (for checkout)
const getCartTotal = async (req, res) => {
  try {
    const userId = req.user.userId;

    const cartTotal = await Cart.getCartTotal(userId);

    return res.status(200).json({
      success: true,
      ...cartTotal
    });
  } catch (error) {
    console.error('Get cart total error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to calculate cart total'
    });
  }
};

module.exports = {
  addToCart,
  getCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  getCartTotal
};
