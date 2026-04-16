// Order Model backed by MongoDB
// Handles all order-related operations

const mongoose = require('mongoose');
const { OrderModel, UserModel, FoodModel } = require('./_mongo');

const createOrder = async (userId, totalAmount, address, cartItems) => {
  const order = await OrderModel.create({
    user_id: userId,
    total: Number(totalAmount),
    status: 'pending',
    address,
    items: cartItems.map((item) => ({
      food_id: item.foodId,
      quantity: item.quantity,
      price: Number(item.price)
    }))
  });

  return {
    success: true,
    orderId: order._id.toString(),
    message: 'Order placed successfully'
  };
};

const getOrderById = async (orderId) => {
  if (!mongoose.Types.ObjectId.isValid(orderId)) {
    return null;
  }

  const order = await OrderModel.findById(orderId).populate('items.food_id');
  if (!order) return null;

  return {
    id: order._id.toString(),
    user_id: order.user_id.toString(),
    total: Number(order.total),
    status: order.status,
    address: order.address,
    created_at: order.created_at,
    items: order.items.map((item) => ({
      id: item._id.toString(),
      food_id: item.food_id?._id?.toString() || item.food_id?.toString() || '',
      name: item.food_id?.name || 'Unknown Item',
      image_url: item.food_id?.image_url || '/uploads/default-food.jpg',
      quantity: item.quantity,
      price: Number(item.price),
      itemTotal: Number(item.quantity) * Number(item.price)
    }))
  };
};

const getUserOrders = async (userId) => {
  const orders = await OrderModel.find({ user_id: userId }).sort({ created_at: -1 });

  return orders.map((order) => ({
    id: order._id.toString(),
    total: Number(order.total),
    status: order.status,
    address: order.address,
    created_at: order.created_at,
    itemCount: order.items.length
  }));
};

const updateOrderStatus = async (orderId, status) => {
  const validStatuses = ['pending', 'preparing', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    throw new Error('Invalid order status');
  }

  await OrderModel.findByIdAndUpdate(orderId, { status });
  return { success: true, message: `Order status updated to ${status}` };
};

const getAllOrders = async () => {
  const orders = await OrderModel.find()
    .sort({ created_at: -1 })
    .populate('user_id');

  return orders.map((order) => ({
    id: order._id.toString(),
    user_id: order.user_id?._id?.toString() || '',
    userName: order.user_id?.name || 'Unknown User',
    userEmail: order.user_id?.email || '',
    total: Number(order.total),
    status: order.status,
    address: order.address,
    created_at: order.created_at,
    itemCount: order.items.length
  }));
};

const getDashboardStats = async () => {
  const [totalUsers, totalOrders, deliveredRevenue, recentOrders] = await Promise.all([
    UserModel.countDocuments({ role: 'user' }),
    OrderModel.countDocuments(),
    OrderModel.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, totalRevenue: { $sum: '$total' } } }
    ]),
    OrderModel.find().sort({ created_at: -1 }).limit(5).populate('user_id')
  ]);

  return {
    totalUsers,
    totalOrders,
    totalRevenue: deliveredRevenue[0]?.totalRevenue || 0,
    recentOrders: recentOrders.map((order) => ({
      id: order._id.toString(),
      name: order.user_id?.name || 'Unknown User',
      total: Number(order.total),
      status: order.status,
      created_at: order.created_at
    }))
  };
};

module.exports = {
  createOrder,
  getOrderById,
  getUserOrders,
  updateOrderStatus,
  getAllOrders,
  getDashboardStats
};
