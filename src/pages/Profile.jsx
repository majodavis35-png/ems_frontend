import React, { useEffect, useState } from 'react';
import API from '../api.js';
import './Profile.css';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [showChangePassword, setShowChangePassword] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get('/api/auth/profile/');
        setProfile(res.data);
      } catch (err) {
        console.error('Error fetching profile:', err);
      }
    };
    fetchProfile();
  }, []);

  if (!profile) return <p className="loading-text">Loading profile...</p>;

  const toggleChangePassword = () => {
    setShowChangePassword(!showChangePassword);
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>{profile.first_name || ''} {profile.last_name || ''}</h2>
        <p className="username">@{profile.username}</p>
        <div className="profile-details">
          <p><strong>Email:</strong> {profile.email || 'Not provided'}</p>
          <p><strong>Phone:</strong> {profile.profile?.phone || 'Not provided'}</p>
          <p><strong>Department:</strong> {profile.profile?.department || 'Not provided'}</p>
        </div>
        <button className="change-password-btn" onClick={toggleChangePassword}>
          Change Password
        </button>

        {showChangePassword && (
          <div className="change-password-form">
            <a href="/change-password">Go to Change Password</a>
          </div>
        )}
      </div>
    </div>
  );
}
