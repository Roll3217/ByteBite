// Food Controller
// Handles food item operations (browse, search, admin add/edit/delete)

const Food = require('../models/Food');
const fs = require('fs');
const path = require('path');

// Get All Foods (with optional category filter)
const getAllFoods = async (req, res) => {
  try {
    const { category } = req.query;

    const foods = await Food.getAllFoods(category);

    return res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    console.error('Get foods error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch foods'
    });
  }
};

// Get Food by ID
const getFoodById = async (req, res) => {
  try {
    const { id } = req.params;

    const food = await Food.getFoodById(id);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    return res.status(200).json({
      success: true,
      food
    });
  } catch (error) {
    console.error('Get food error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch food'
    });
  }
};

// Search Foods
const searchFoods = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    const foods = await Food.searchFoods(query);

    return res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    console.error('Search error:', error);
    return res.status(500).json({
      success: false,
      message: 'Search failed'
    });
  }
};

// Get Categories
const getCategories = async (req, res) => {
  try {
    const categories = await Food.getAllCategories();

    return res.status(200).json({
      success: true,
      categories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch categories'
    });
  }
};

// Get Popular Foods
const getPopularFoods = async (req, res) => {
  try {
    const foods = await Food.getPopularFoods(6);

    return res.status(200).json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error) {
    console.error('Get popular foods error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch popular foods'
    });
  }
};

// Add Food (Admin only)
const addFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    // Validate input
    if (!name || !price || !category) {
      return res.status(400).json({
        success: false,
        message: 'Name, price, and category are required'
      });
    }

    // Handle image upload
    let imageUrl = '/uploads/default-food.jpg'; // Default image
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const result = await Food.createFood(name, description, price, category, imageUrl);

    return res.status(201).json({
      success: true,
      message: 'Food item added successfully',
      result
    });
  } catch (error) {
    console.error('Add food error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to add food item'
    });
  }
};

// Update Food (Admin only)
const updateFood = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({
        success: false,
        message: 'Name, price, and category are required'
      });
    }

    const food = await Food.getFoodById(id);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    // Handle image upload
    let imageUrl = food.image_url;
    if (req.file) {
      // Delete old image if exists
      if (food.image_url && food.image_url !== '/uploads/default-food.jpg') {
        const oldImagePath = path.join(__dirname, '..', food.image_url);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      imageUrl = `/uploads/${req.file.filename}`;
    }

    await Food.updateFood(id, name, description, price, category, imageUrl);

    return res.status(200).json({
      success: true,
      message: 'Food item updated successfully'
    });
  } catch (error) {
    console.error('Update food error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update food item'
    });
  }
};

// Delete Food (Admin only)
const deleteFood = async (req, res) => {
  try {
    const { id } = req.params;

    const food = await Food.getFoodById(id);
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    await Food.deleteFood(id);

    return res.status(200).json({
      success: true,
      message: 'Food item deleted successfully'
    });
  } catch (error) {
    console.error('Delete food error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete food item'
    });
  }
};

module.exports = {
  getAllFoods,
  getFoodById,
  searchFoods,
  getCategories,
  getPopularFoods,
  addFood,
  updateFood,
  deleteFood
};
