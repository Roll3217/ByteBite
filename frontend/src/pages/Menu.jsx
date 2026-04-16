// Menu Page
// Browse and filter food items

import React, { useEffect, useState } from 'react';
import { foodAPI } from '../services/api';
import { useToast } from '../context/ToastContext';
import FoodCard from '../components/FoodCard';
import Loading from '../components/Loading';
import '../styles/Menu.css';

export default function Menu() {
  const { showToast } = useToast();
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFoods();
    fetchCategories();
  }, []);

  const fetchFoods = async (category = null) => {
    try {
      setLoading(true);
      const response = await foodAPI.getAllFoods(category);
      if (response.data.success) {
        setFoods(response.data.foods);
      }
    } catch (error) {
      console.error('Error fetching foods:', error);
      showToast('Failed to load foods', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await foodAPI.getCategories();
      if (response.data.success) {
        setCategories(response.data.categories);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    fetchFoods(category);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchFoods();
      return;
    }

    try {
      setLoading(true);
      const response = await foodAPI.searchFoods(searchQuery);
      if (response.data.success) {
        setFoods(response.data.foods);
      }
    } catch (error) {
      console.error('Error searching foods:', error);
      showToast('Search failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading fullscreen />;

  return (
    <div className="menu-page container">
      <h1>🍽️ Our Menu</h1>

      {/* Search Bar */}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for your favorite food..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          🔍 Search
        </button>
      </form>

      {/* Categories */}
      <div className="categories">
        <button
          className={`category-btn ${!selectedCategory ? 'active' : ''}`}
          onClick={() => {
            setSelectedCategory(null);
            fetchFoods();
          }}
        >
          All Items
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Foods Grid */}
      {foods.length > 0 ? (
        <div className="foods-grid grid-4 gap-md">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No foods found. Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}
