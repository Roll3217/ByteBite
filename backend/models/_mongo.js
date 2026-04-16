// Shared MongoDB models and serializers
// Centralizes mongoose schemas used by backend model functions

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    category: { type: String, required: true, trim: true },
    image_url: { type: String, default: '/uploads/default-food.jpg' },
    is_available: { type: Boolean, default: true }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

foodSchema.index({ name: 'text', description: 'text' });

const cartSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    food_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
    quantity: { type: Number, default: 1, min: 1 }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

cartSchema.index({ user_id: 1, food_id: 1 }, { unique: true });

const orderItemSchema = new mongoose.Schema(
  {
    food_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true }
  },
  { _id: true }
);

const orderSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'preparing', 'delivered', 'cancelled'],
      default: 'pending'
    },
    address: { type: String, required: true },
    items: { type: [orderItemSchema], default: [] }
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
  }
);

const UserModel = mongoose.models.User || mongoose.model('User', userSchema);
const FoodModel = mongoose.models.Food || mongoose.model('Food', foodSchema);
const CartModel = mongoose.models.Cart || mongoose.model('Cart', cartSchema);
const OrderModel = mongoose.models.Order || mongoose.model('Order', orderSchema);

const serializeUser = (user, includePassword = false) => {
  if (!user) return null;

  const serialized = {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    created_at: user.created_at
  };

  if (includePassword) {
    serialized.password = user.password;
  }

  return serialized;
};

const serializeFood = (food) => {
  if (!food) return null;

  return {
    id: food._id.toString(),
    name: food.name,
    description: food.description,
    price: Number(food.price),
    category: food.category,
    image_url: food.image_url,
    is_available: food.is_available,
    created_at: food.created_at,
    updated_at: food.updated_at
  };
};

module.exports = {
  UserModel,
  FoodModel,
  CartModel,
  OrderModel,
  serializeUser,
  serializeFood
};
