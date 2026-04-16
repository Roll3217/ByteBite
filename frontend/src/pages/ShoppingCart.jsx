// Shopping Cart Page
// User's shopping cart and checkout

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { orderAPI } from '../services/api';
import Cart from '../components/Cart';
import '../styles/ShoppingCart.css';

export default function ShoppingCart() {
  const { isAuthenticated } = useAuth();
  const { cartItems, total, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState('');

  if (!isAuthenticated) {
    return (
      <div className="container center-message">
        <div className="message-box">
          <h2>🔐 Login Required</h2>
          <p>Please login to view your cart</p>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some delicious food to get started!</p>
          <button className="btn btn-primary" onClick={() => navigate('/menu')}>
            Browse Menu 🍽️
          </button>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (!address.trim()) {
      showToast('Please enter your delivery address', 'warning');
      return;
    }

    setLoading(true);

    try {
      const response = await orderAPI.placeOrder(address, cartItems);
      if (response.data.success) {
        showToast('Order placed successfully! 🎉', 'success');
        clearCart();
        navigate(`/orders/${response.data.orderId}`);
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to place order';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const finalTotal = total * 1.05; // With 5% tax

  return (
    <div className="shopping-cart-page container">
      <h1>🛒 Shopping Cart</h1>
      
      <Cart />

      {/* Checkout Form */}
      <div className="checkout-section">
        <h3>📍 Delivery Address</h3>
        <form onSubmit={handlePlaceOrder} className="checkout-form">
          <div className="form-group">
            <label>Delivery Address *</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your complete delivery address"
              rows="3"
              required
            />
          </div>

          <div className="order-summary">
            <h4>Order Summary</h4>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee:</span>
              <span>₹0 (Free)</span>
            </div>
            <div className="summary-row">
              <span>Tax (5%):</span>
              <span>₹{(total * 0.05).toFixed(2)}</span>
            </div>
            <hr />
            <div className="summary-total">
              <span>Total Amount:</span>
              <span>₹{finalTotal.toFixed(2)}</span>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-large"
            disabled={loading}
          >
            {loading ? '⏳ Processing...' : '✅ Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}
