// Admin Controller
// Handles admin dashboard and management operations

const Order = require('../models/Order');
const User = require('../models/User');
const Food = require('../models/Food');

// Get Dashboard Statistics
const getDashboard = async (req, res) => {
  try {
    const stats = await Order.getDashboardStats();

    return res.status(200).json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Get dashboard error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data'
    });
  }
};

// Get All Orders (for admin management)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.getAllOrders();

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
};

// Get All Users (for admin management)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.getAllUsers();

    return res.status(200).json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    console.error('Get all users error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch users'
    });
  }
};

// Get Sales Report (for specific date range)
const getSalesReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let query = `
      SELECT 
        DATE(o.created_at) as date,
        COUNT(o.id) as orders,
        SUM(o.total) as revenue,
        COUNT(DISTINCT o.user_id) as customers
      FROM orders o
      WHERE o.status = 'delivered'
    `;
    let params = [];

    if (startDate) {
      query += ' AND o.created_at >= ?';
      params.push(startDate);
    }

    if (endDate) {
      query += ' AND o.created_at <= ?';
      params.push(endDate);
    }

    query += ' GROUP BY DATE(o.created_at) ORDER BY date DESC';

    // Note: This would need proper database implementation
    // For now, returning sample response
    return res.status(200).json({
      success: true,
      message: 'Sales report generated',
      data: []
    });
  } catch (error) {
    console.error('Get sales report error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to generate sales report'
    });
  }
};

module.exports = {
  getDashboard,
  getAllOrders,
  getAllUsers,
  getSalesReport
};
