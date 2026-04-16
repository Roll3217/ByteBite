// Food Routes
// Routes: /api/foods/*

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { verifyAuth, isAdmin } = require('../middleware/authMiddleware');
const foodController = require('../controllers/foodController');

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Create unique filename: food-timestamp-randomstring.jpg
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'food-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Filter only image files
const fileFilter = (req, file, cb) => {
  const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB max
});

// Public Routes
// GET /api/foods - Get all foods (with optional category filter)
router.get('/', foodController.getAllFoods);

// GET /api/foods/categories - Get all categories
router.get('/categories', foodController.getCategories);

// GET /api/foods/popular - Get popular foods
router.get('/popular', foodController.getPopularFoods);

// GET /api/foods/search - Search foods
router.get('/search', foodController.searchFoods);

// GET /api/foods/:id - Get single food by ID
router.get('/:id', foodController.getFoodById);

// Admin Routes (require JWT + admin role)
// POST /api/foods - Add new food item (admin only)
router.post('/', verifyAuth, isAdmin, upload.single('image'), foodController.addFood);

// PUT /api/foods/:id - Update food item (admin only)
router.put('/:id', verifyAuth, isAdmin, upload.single('image'), foodController.updateFood);

// DELETE /api/foods/:id - Delete food item (admin only)
router.delete('/:id', verifyAuth, isAdmin, foodController.deleteFood);

module.exports = router;
