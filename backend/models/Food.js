// Food Model backed by MongoDB
// Handles all food item-related operations

const mongoose = require('mongoose');
const { FoodModel, OrderModel, serializeFood } = require('./_mongo');

const getAllFoods = async (category = null) => {
  const filter = { is_available: true };
  if (category) {
    filter.category = category;
  }

  const foods = await FoodModel.find(filter).sort({ created_at: -1 });
  return foods.map((food) => serializeFood(food));
};

const getFoodById = async (foodId) => {
  if (!mongoose.Types.ObjectId.isValid(foodId)) {
    return null;
  }

  const food = await FoodModel.findOne({ _id: foodId, is_available: true });
  return serializeFood(food);
};

const searchFoods = async (searchTerm) => {
  const regex = new RegExp(searchTerm.trim(), 'i');
  const foods = await FoodModel.find({
    is_available: true,
    $or: [{ name: regex }, { description: regex }]
  }).sort({ name: 1 });

  return foods.map((food) => serializeFood(food));
};

const getFoodsByCategory = async (category) => {
  const foods = await FoodModel.find({
    category,
    is_available: true
  }).sort({ name: 1 });

  return foods.map((food) => serializeFood(food));
};

const getAllCategories = async () => {
  return FoodModel.distinct('category', { is_available: true });
};

const createFood = async (name, description, price, category, imageUrl) => {
  const food = await FoodModel.create({
    name,
    description,
    price: Number(price),
    category,
    image_url: imageUrl
  });

  return { success: true, foodId: food._id.toString(), message: 'Food item created' };
};

const updateFood = async (foodId, name, description, price, category, imageUrl) => {
  await FoodModel.findByIdAndUpdate(foodId, {
    name,
    description,
    price: Number(price),
    category,
    image_url: imageUrl
  });

  return { success: true, message: 'Food item updated' };
};

const deleteFood = async (foodId) => {
  await FoodModel.findByIdAndUpdate(foodId, { is_available: false });
  return { success: true, message: 'Food item deleted' };
};

const getPopularFoods = async (limit = 6) => {
  const popularFoods = await OrderModel.aggregate([
    { $unwind: { path: '$items', preserveNullAndEmptyArrays: false } },
    {
      $group: {
        _id: '$items.food_id',
        order_count: { $sum: '$items.quantity' }
      }
    },
    { $sort: { order_count: -1 } },
    { $limit: limit }
  ]);

  const orderCountByFoodId = new Map(
    popularFoods.map((item) => [item._id.toString(), item.order_count])
  );

  const popularFoodIds = popularFoods.map((item) => item._id);
  const foods = popularFoodIds.length
    ? await FoodModel.find({ _id: { $in: popularFoodIds }, is_available: true })
    : [];

  const serializedPopularFoods = foods
    .sort((a, b) => {
      const aCount = orderCountByFoodId.get(a._id.toString()) || 0;
      const bCount = orderCountByFoodId.get(b._id.toString()) || 0;
      return bCount - aCount;
    })
    .map((food) => ({
      ...serializeFood(food),
      order_count: orderCountByFoodId.get(food._id.toString()) || 0
    }));

  if (serializedPopularFoods.length >= limit) {
    return serializedPopularFoods.slice(0, limit);
  }

  const remainingFoods = await FoodModel.find({
    _id: { $nin: popularFoodIds },
    is_available: true
  })
    .sort({ created_at: -1 })
    .limit(limit - serializedPopularFoods.length);

  return [
    ...serializedPopularFoods,
    ...remainingFoods.map((food) => ({
      ...serializeFood(food),
      order_count: 0
    }))
  ];
};

module.exports = {
  getAllFoods,
  getFoodById,
  searchFoods,
  getFoodsByCategory,
  getAllCategories,
  createFood,
  updateFood,
  deleteFood,
  getPopularFoods
};
