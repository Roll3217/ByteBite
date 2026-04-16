// Admin Dashboard
// Admin control panel for managing food items and orders

import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { adminAPI, foodAPI } from '../services/api';
import FoodCard from '../components/FoodCard';
import Loading from '../components/Loading';
import '../styles/AdminDashboard.css';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [stats, setStats] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    if (user?.role !== 'admin') {
      showToast('Access denied. Admin privileges required.', 'error');
      return;
    }

    fetchDashboardData();
  }, [showToast, user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, foodsRes] = await Promise.all([
        adminAPI.getDashboard(),
        foodAPI.getAllFoods()
      ]);

      if (statsRes.data.success) {
        setStats(statsRes.data.stats);
      }

      if (foodsRes.data.success) {
        setFoods(foodsRes.data.foods);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      showToast('Failed to load dashboard', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading fullscreen />;

  return (
    <div className="admin-dashboard container">
      <h1>🔧 Admin Dashboard</h1>

      {/* Navigation Tabs */}
      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          📊 Dashboard
        </button>
        <button 
          className={`tab-btn ${activeTab === 'foods' ? 'active' : ''}`}
          onClick={() => setActiveTab('foods')}
        >
          🍔 Manage Foods
        </button>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="dashboard-section">
          <div className="stats-grid grid-3 gap-lg">
            {/* Total Users */}
            <div className="stat-card card">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <h3>Total Users</h3>
                <p className="stat-value">{stats?.totalUsers || 0}</p>
              </div>
            </div>

            {/* Total Orders */}
            <div className="stat-card card">
              <div className="stat-icon">📦</div>
              <div className="stat-info">
                <h3>Total Orders</h3>
                <p className="stat-value">{stats?.totalOrders || 0}</p>
              </div>
            </div>

            {/* Total Revenue */}
            <div className="stat-card card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>Total Revenue</h3>
                <p className="stat-value">₹{(stats?.totalRevenue || 0).toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="recent-orders card">
            <h3>Recent Orders</h3>
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentOrders?.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.name}</td>
                    <td>₹{order.total}</td>
                    <td><span className={`status-badge status-${order.status}`}>{order.status}</span></td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Foods Management Tab */}
      {activeTab === 'foods' && (
        <div className="foods-section">
          <div className="section-header">
            <h3>💪 Manage Food Items</h3>
            <button className="btn btn-primary">
              ➕ Add New Food
            </button>
          </div>

          <div className="foods-grid grid-4 gap-md">
            {foods.map((food) => (
              <FoodCard 
                key={food.id} 
                food={food}
                isAdmin={true}
                onEdit={() => showToast('Edit feature coming soon', 'info')}
                onDelete={() => showToast('Delete feature coming soon', 'info')}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
