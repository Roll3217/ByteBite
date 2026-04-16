// Seed data for MongoDB
// Ensures the app has demo users and menu items on first run

const bcrypt = require('bcryptjs');
const { UserModel, FoodModel } = require('../models/_mongo');

const sampleFoods = [
  {
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato, mozzarella, and fresh basil',
    price: 299.99,
    category: 'Pizza',
    image_url: 'https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/webp/basic-italian-pizza-margherita-QSKbYJJhCNO3QL0havlWm.webp'
  },
  {
    name: 'Pepperoni Pizza',
    description: 'Pizza topped with pepperoni, cheese, and tomato sauce',
    price: 349.99,
    category: 'Pizza',
    image_url: 'https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/generated/webp/delicious-pepperoni-pizza-with-fresh-herbs-NvwGIvp3Bkd5FBJ-f37I0.webp'
  },
  {
    name: 'Veggie Burger',
    description: 'Delicious vegetarian burger with fresh vegetables',
    price: 249.99,
    category: 'Burger',
    image_url: 'https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/webp/juicy-vegan-burger-with-sweet-and-sour-sauce-f-T-hl8QhL-Cnu62TLSKk.webp'
  },
  {
    name: 'Chicken Burger',
    description: 'Juicy grilled chicken burger with special sauce',
    price: 299.99,
    category: 'Burger',
    image_url: 'https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/webp/homemade-french-fries-with-burger-_jpv39hXFBImG3T0ojoxK.webp'
  },
  {
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with parmesan and croutons',
    price: 199.99,
    category: 'Salad',
    image_url: 'https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/webp/healthy-salad-on-a-pastel-orange-background-m7qRPEWBK4kgC3tfYzE8a.webp'
  },
  {
    name: 'Grilled Chicken Sandwich',
    description: 'Succulent grilled chicken with fresh veggies',
    price: 279.99,
    category: 'Sandwich',
    image_url: 'https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/generated/webp/delicious-roast-beef-sandwich-with-fries-and-salad-hXSa5fWyns2iOOvspkWpP.webp'
  },
  {
    name: 'Coke 2L',
    description: 'Refreshing cold cola drink',
    price: 99.99,
    category: 'Beverages',
    image_url: 'https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/webp/refreshing-drinks-and-snacks-arrangement-M2Z8OQkNtEHzZuOLDMPqg.webp'
  },
  {
    name: 'Orange Juice',
    description: 'Fresh squeezed orange juice',
    price: 129.99,
    category: 'Beverages',
    image_url: 'https://pub-aaa82e9851064d22b954c3ebbafc9ae6.r2.dev/legacy/webp/pouring-orange-juice-on-picnic-ON_oBb-GGC-DfGpkRm3-k.webp'
  }
];

const seedDatabase = async () => {
  const userCount = await UserModel.countDocuments();

  if (userCount === 0) {
    const [userPassword, adminPassword] = await Promise.all([
      bcrypt.hash('password123', 10),
      bcrypt.hash('admin123', 10)
    ]);

    await UserModel.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: userPassword,
        role: 'user'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: userPassword,
        role: 'user'
      },
      {
        name: 'Admin User',
        email: 'admin@bytebite.com',
        password: adminPassword,
        role: 'admin'
      }
    ]);
  }

  const foodCount = await FoodModel.countDocuments();
  if (foodCount === 0) {
    await FoodModel.insertMany(sampleFoods);
  } else {
    await Promise.all(
      sampleFoods.map((food) =>
        FoodModel.updateOne(
          { name: food.name },
          {
            $set: {
              description: food.description,
              price: food.price,
              category: food.category,
              image_url: food.image_url,
              is_available: true
            }
          }
        )
      )
    );
  }
};

module.exports = {
  seedDatabase
};
