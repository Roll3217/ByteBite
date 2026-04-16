// Home Page
// Landing page of the application

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { foodAPI } from '../services/api';
import { useToast } from '../context/ToastContext';
import FoodCard from '../components/FoodCard';
import Loading from '../components/Loading';
import '../styles/Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPopularFoods = async () => {
      try {
        setLoading(true);
        const response = await foodAPI.getPopularFoods();
        if (response.data.success) {
          setFoods(response.data.foods);
        }
      } catch (error) {
        console.error('Error fetching popular foods:', error);
        showToast('Failed to load popular foods', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchPopularFoods();
  }, []);

  if (loading) return <Loading fullscreen />;

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>🍔 Welcome to ByteBite</h1>
          <p>Bytes of Taste - Get Your Favorite Food Delivered Fast!</p>
          <button 
            className="btn btn-primary btn-large"
            onClick={() => navigate('/menu')}
          >
            Order Now 🚀
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features container">
        <h2>Why Choose ByteBite?</h2>
        <div className="features-grid grid-3 gap-lg">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Super Fast</h3>
            <p>Delivery in 30 minutes or less!</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🍽️</div>
            <h3>Variety</h3>
            <p>1000+ restaurants & food options</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Customer Care</h3>
            <p>24/7 support for your queries</p>
          </div>
        </div>
      </section>

      {/* Popular Foods Section */}
      <section className="popular container">
        <h2>Popular Items</h2>
        <div className="foods-grid grid-4 gap-md">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Order?</h2>
          <p>Browse our full menu and place your order now!</p>
          <button 
            className="btn btn-primary btn-large"
            onClick={() => navigate('/menu')}
          >
            Explore Menu 🍕
          </button>
        </div>
      </section>
    </div>
  );
}
