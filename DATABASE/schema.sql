-- ============================================
-- ByteBite Database Schema
-- MySQL Database Creation Queries
-- ============================================

-- Create Database
CREATE DATABASE IF NOT EXISTS bytebite_db;
USE bytebite_db;

-- ============================================
-- USERS TABLE
-- Stores user account information
-- ============================================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- ============================================
-- FOODS TABLE
-- Stores food items/menu
-- ============================================
CREATE TABLE foods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50) NOT NULL,
  image_url VARCHAR(255),
  is_available BOOLEAN DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_available (is_available),
  FULLTEXT INDEX ft_name_description (name, description)
);

-- ============================================
-- CART TABLE
-- Stores items in user shopping carts
-- ============================================
CREATE TABLE cart (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  food_id INT NOT NULL,
  quantity INT DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  UNIQUE KEY unique_user_food (user_id, food_id)
);

-- ============================================
-- ORDERS TABLE
-- Stores customer orders
-- ============================================
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'preparing', 'delivered', 'cancelled') DEFAULT 'pending',
  address TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);

-- ============================================
-- ORDER_ITEMS TABLE
-- Stores individual items in each order
-- ============================================
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  food_id INT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (food_id) REFERENCES foods(id) ON DELETE RESTRICT,
  INDEX idx_order_id (order_id),
  INDEX idx_food_id (food_id)
);

-- ============================================
-- Sample Data (Optional - for testing)
-- ============================================

-- Insert sample users
INSERT INTO users (name, email, password, role) VALUES
('John Doe', 'john@example.com', '$2a$10$YourHashedPassword1', 'user'),
('Jane Smith', 'jane@example.com', '$2a$10$YourHashedPassword2', 'user'),
('Admin User', 'admin@bytebite.com', '$2a$10$YourHashedPassword3', 'admin');

-- Insert sample food items
INSERT INTO foods (name, description, price, category, image_url) VALUES
('Margherita Pizza', 'Classic pizza with tomato, mozzarella, and fresh basil', 299.99, 'Pizza', '/uploads/pizza-margherita.jpg'),
('Pepperoni Pizza', 'Pizza topped with pepperoni, cheese, and tomato sauce', 349.99, 'Pizza', '/uploads/pizza-pepperoni.jpg'),
('Veggie Burger', 'Delicious vegetarian burger with fresh vegetables', 249.99, 'Burger', '/uploads/burger-veggie.jpg'),
('Chicken Burger', 'Juicy grilled chicken burger with special sauce', 299.99, 'Burger', '/uploads/burger-chicken.jpg'),
('Caesar Salad', 'Fresh romaine lettuce with parmesan and croutons', 199.99, 'Salad', '/uploads/salad-caesar.jpg'),
('Grilled Chicken Sandwich', 'Succulent grilled chicken with fresh veggies', 279.99, 'Sandwich', '/uploads/sandwich-chicken.jpg'),
('Coke 2L', 'Refreshing cold cola drink', 99.99, 'Beverages', '/uploads/coke-2l.jpg'),
('Orange Juice', 'Fresh squeezed orange juice', 129.99, 'Beverages', '/uploads/juice-orange.jpg');

-- ============================================
-- Views (for easier querying)
-- ============================================

-- View: User Orders with Item Count
CREATE VIEW user_orders_summary AS
SELECT 
  o.id as order_id,
  u.name as user_name,
  u.email as user_email,
  o.total,
  o.status,
  o.created_at,
  COUNT(oi.id) as item_count
FROM orders o
JOIN users u ON o.user_id = u.id
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, u.id, u.name, u.email, o.total, o.status, o.created_at;

-- ============================================
-- Notes for Setup
-- ============================================
-- 1. Replace hashed passwords in sample data with actual bcrypt hashes
-- 2. Update image URLs to match your actual image paths
-- 3. Adjust decimal places and constraints as needed
-- 4. Create indexes for frequently queried columns
-- 5. Set up automated backups
-- 6. Consider adding triggers for audit logging
