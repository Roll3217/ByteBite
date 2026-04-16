// Food Card Component
// Displays individual food item

import React from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import '../styles/FoodCard.css';

export default function FoodCard({ food, onEdit, onDelete, isAdmin = false }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [quantity, setQuantity] = React.useState(1);

  const handleAddToCart = () => {
    addToCart(food, quantity);
    showToast(`${food.name} added to cart!`, 'success');
    setQuantity(1);
  };

  return (
    <div className="food-card card">
      {/* Food Image */}
      <div className="food-image">
        <img src={food.image_url} alt={food.name} />
        <span className="category-badge">{food.category}</span>
      </div>

      {/* Food Details */}
      <div className="food-details">
        <h4>{food.name}</h4>
        <p className="food-description">{food.description}</p>

        {/* Rating (placeholder) */}
        <div className="rating">
          <span className="stars">⭐⭐⭐⭐⭐</span>
          <span className="rating-value">4.8/5</span>
        </div>

        {/* Price */}
        <div className="food-price">₹{food.price.toFixed(2)}</div>

        {/* Quantity & Add to Cart */}
        {!isAdmin && (
          <div className="food-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <input type="number" value={quantity} onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))} />
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button className="btn btn-primary" onClick={handleAddToCart}>
              🛒 Add to Cart
            </button>
          </div>
        )}

        {/* Admin Actions */}
        {isAdmin && (
          <div className="admin-actions">
            <button className="btn btn-secondary" onClick={() => onEdit(food)}>
              ✏️ Edit
            </button>
            <button className="btn btn-danger" onClick={() => onDelete(food.id)}>
              🗑️ Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
