// Profile Page
// User profile and account management

import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { authAPI } from '../services/api';
import '../styles/Profile.css';

export default function Profile() {
  const { user, updateUserProfile } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authAPI.updateProfile(formData.name, formData.email);
      if (response.data.success) {
        updateUserProfile({
          ...user,
          name: formData.name,
          email: formData.email
        });
        showToast('Profile updated successfully! ✅', 'success');
        setEditMode(false);
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update profile';
      showToast(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page container">
      <h1>👤 My Profile</h1>

      <div className="profile-card card">
        <div className="profile-header">
          <div className="avatar">👤</div>
          <div className="profile-info">
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
            <span className="role-badge">{user?.role?.toUpperCase() || ''}</span>
          </div>
        </div>

        {!editMode ? (
          <button 
            className="btn btn-primary"
            onClick={() => setEditMode(true)}
          >
            ✏️ Edit Profile
          </button>
        ) : (
          <form onSubmit={handleUpdateProfile} className="edit-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
              <button 
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setEditMode(false);
                  setFormData({ name: user.name, email: user.email });
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Account Information */}
      <div className="account-info card">
        <h3>Account Information</h3>
        <div className="info-row">
          <span className="label">Member Since:</span>
          <span className="value">{new Date(user?.created_at).toLocaleDateString()}</span>
        </div>
        <div className="info-row">
          <span className="label">Account Status:</span>
          <span className="value active">Active ✅</span>
        </div>
        <div className="info-row">
          <span className="label">Account Type:</span>
          <span className="value">{user?.role === 'admin' ? 'Administrator' : 'Customer'}</span>
        </div>
      </div>
    </div>
  );
}
