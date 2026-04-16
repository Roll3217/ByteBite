// Cart Model backed by MongoDB
// Handles all shopping cart-related operations

const mongoose = require('mongoose');
const { CartModel, FoodModel } = require('./_mongo');

const addToCart = async (userId, foodId, quantity) => {
  const existingItem = await CartModel.findOne({
    user_id: userId,
    food_id: foodId
  });

  if (existingItem) {
    existingItem.quantity += quantity;
    await existingItem.save();
    return { success: true, message: 'Item quantity updated in cart' };
  }

  await CartModel.create({
    user_id: userId,
    food_id: foodId,
    quantity
  });

  return { success: true, message: 'Item added to cart' };
};

const getCart = async (userId) => {
  const cartItems = await CartModel.find({ user_id: userId })
    .sort({ created_at: -1 })
    .populate('food_id');

  return cartItems
    .filter((item) => item.food_id && item.food_id.is_available)
    .map((item) => ({
      cartId: item._id.toString(),
      quantity: item.quantity,
      foodId: item.food_id._id.toString(),
      name: item.food_id.name,
      price: Number(item.food_id.price),
      image_url: item.food_id.image_url,
      category: item.food_id.category,
      itemTotal: Number(item.food_id.price) * item.quantity
    }));
};

const updateCartQuantity = async (cartId, newQuantity) => {
  if (!mongoose.Types.ObjectId.isValid(cartId)) {
    return { success: true, message: 'Cart updated' };
  }

  if (newQuantity <= 0) {
    await CartModel.findByIdAndDelete(cartId);
  } else {
    await CartModel.findByIdAndUpdate(cartId, { quantity: newQuantity });
  }

  return { success: true, message: 'Cart updated' };
};

const removeFromCart = async (cartId) => {
  if (mongoose.Types.ObjectId.isValid(cartId)) {
    await CartModel.findByIdAndDelete(cartId);
  }

  return { success: true, message: 'Item removed from cart' };
};

const clearCart = async (userId) => {
  await CartModel.deleteMany({ user_id: userId });
  return { success: true, message: 'Cart cleared' };
};

const getCartTotal = async (userId) => {
  const cartItems = await getCart(userId);

  return {
    itemCount: cartItems.length,
    totalAmount: cartItems.reduce((sum, item) => sum + item.itemTotal, 0)
  };
};

const getCartItemCount = async (userId) => {
  return CartModel.countDocuments({ user_id: userId });
};

module.exports = {
  addToCart,
  getCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  getCartTotal,
  getCartItemCount
};
