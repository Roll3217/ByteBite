// Cart Component
// Displays shopping cart items

import React from 'react';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, total } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some delicious food to get started!</p>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            {/* Item Image */}
            <img src={item.image_url} alt={item.name} className="cart-item-image" />

            {/* Item Details */}
            <div className="cart-item-details">
              <h4>{item.name}</h4>
              <p className="cart-item-price">₹{item.price.toFixed(2)}</p>
            </div>

            {/* Quantity Controls */}
            <div className="quantity-selector">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
              <input 
                type="number" 
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, Math.max(1, parseInt(e.target.value) || 1))}
              />
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>

            {/* Item Total */}
            <div className="cart-item-total">
              ₹{(item.price * item.quantity).toFixed(2)}
            </div>

            {/* Remove Button */}
            <button 
              className="btn-remove"
              onClick={() => removeFromCart(item.id)}
              title="Remove from cart"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="cart-summary">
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
          <span>Total:</span>
          <span>₹{(total * 1.05).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
