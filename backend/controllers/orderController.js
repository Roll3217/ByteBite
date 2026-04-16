// Order Controller
// Handles order operations (place order, view history, manage status)

const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Food = require('../models/Food');

// Place Order
const placeOrder = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { address, items = [] } = req.body;

    if (!address) {
      return res.status(400).json({
        success: false,
        message: 'Delivery address is required'
      });
    }

    // Get user's cart
    let cartItems = await Cart.getCart(userId);

    if (cartItems.length === 0 && Array.isArray(items) && items.length > 0) {
      const normalizedItems = await Promise.all(
        items.map(async (item) => {
          const foodId = item.foodId || item.id;
          const quantity = Number(item.quantity);

          if (!foodId || !quantity || quantity <= 0) {
            return null;
          }

          const food = await Food.getFoodById(foodId);
          if (!food) {
            return null;
          }

          return {
            foodId: food.id,
            quantity,
            price: food.price,
            itemTotal: food.price * quantity
          };
        })
      );

      cartItems = normalizedItems.filter(Boolean);
    }

    if (cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty. Add items before placing order'
      });
    }

    // Calculate total
    const totalAmount = cartItems.reduce((sum, item) => sum + item.itemTotal, 0);

    // Transform cart items for order
    const orderItems = cartItems.map(item => ({
      foodId: item.foodId,
      quantity: item.quantity,
      price: item.price
    }));

    // Create order
    const result = await Order.createOrder(userId, totalAmount, address, orderItems);

    // Clear cart after successful order
    await Cart.clearCart(userId);

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      orderId: result.orderId,
      totalAmount: parseFloat(totalAmount).toFixed(2)
    });
  } catch (error) {
    console.error('Place order error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to place order'
    });
  }
};

// Get Order Details
const getOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user.userId;

    const order = await Order.getOrderById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Verify order belongs to user (or user is admin)
    if (order.user_id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    return res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    console.error('Get order error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch order'
    });
  }
};

// Get User's Order History
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.userId;

    const orders = await Order.getUserOrders(userId);

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error('Get orders error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
};

// Update Order Status (Admin only)
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    // Check if order exists
    const order = await Order.getOrderById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    await Order.updateOrderStatus(orderId, status);

    return res.status(200).json({
      success: true,
      message: `Order status updated to ${status}`
    });
  } catch (error) {
    console.error('Update order status error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update order status'
    });
  }
};

// Cancel Order
const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user.userId;

    // Get order
    const order = await Order.getOrderById(orderId);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check ownership
    if (order.user_id !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Can only cancel pending or preparing orders
    if (!['pending', 'preparing'].includes(order.status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel order with status: ${order.status}`
      });
    }

    await Order.updateOrderStatus(orderId, 'cancelled');

    return res.status(200).json({
      success: true,
      message: 'Order cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel order error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to cancel order'
    });
  }
};

module.exports = {
  placeOrder,
  getOrder,
  getMyOrders,
  updateOrderStatus,
  cancelOrder
};
