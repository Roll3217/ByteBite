// User Model backed by MongoDB
// Preserves the existing function-based API used by controllers

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { UserModel, serializeUser } = require('./_mongo');

const createUser = async (name, email, password, role = 'user') => {
  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await UserModel.findOne({ email: normalizedEmail });

  if (existingUser) {
    throw new Error('Email already registered');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await UserModel.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    role
  });

  return {
    success: true,
    userId: user._id.toString(),
    message: 'User created successfully'
  };
};

const getUserByEmail = async (email) => {
  const user = await UserModel.findOne({ email: email.toLowerCase().trim() });
  return serializeUser(user, true);
};

const getUserById = async (userId) => {
  const user = await UserModel.findById(userId);
  return serializeUser(user);
};

const verifyPassword = async (plainPassword, hashedPassword) => bcrypt.compare(plainPassword, hashedPassword);

const generateToken = (userId, role) =>
  jwt.sign({ userId, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });

const updateUser = async (userId, name, email) => {
  await UserModel.findByIdAndUpdate(userId, {
    name,
    email: email.toLowerCase().trim()
  });

  return { success: true, message: 'Profile updated successfully' };
};

const getAllUsers = async () => {
  const users = await UserModel.find().sort({ created_at: -1 });
  return users.map((user) => serializeUser(user));
};

const deleteUser = async (userId) => {
  await UserModel.findByIdAndDelete(userId);
  return { success: true, message: 'User deleted successfully' };
};

module.exports = {
  createUser,
  getUserByEmail,
  getUserById,
  verifyPassword,
  generateToken,
  updateUser,
  getAllUsers,
  deleteUser
};
