import React, { useEffect, useState } from 'react';
import '../styles/EditProfilePage.css';
import { useAuth } from '../context/AuthContext';
import { apiMe, apiUpdateMe } from '../api/auth';

const EditProfilePage = () => {
  const { user, setUser } = useAuth();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [avatarPreview, setAvatarPreview] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        if (user?.name) {
          setName(user.name);
          setAvatarUrl(user.avatarUrl || '');
          setAvatarPreview(user.avatarUrl || '');
          return;
        }
        const data = await apiMe();
        if (active && data?.user) {
          setName(data.user.name || '');
          setAvatarUrl(data.user.avatarUrl || '');
          setAvatarPreview(data.user.avatarUrl || '');
        }
      } catch (_e) { /* ignore */ }
    }
    init();
    return () => { active = false; };
  }, [user]);

  const handleAvatarChange = (e) => {
    const url = e.target.value;
    setAvatarUrl(url);
    setAvatarPreview(url);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);
    
    const updates = { 
      name, 
      avatarUrl: avatarUrl || undefined,
      password: password || undefined 
    };
    
    apiUpdateMe(updates)
      .then(({ user: updated }) => {
        setUser(updated);
        setMessage('Profile updated successfully!');
        setPassword('');
        // Update preview with saved avatar
        setAvatarPreview(updated.avatarUrl || '');
      })
      .catch(err => setError(err.message || 'Failed to update'))
      .finally(() => setSaving(false));
  };

  return (
    <div className="edit-profile-page">
      <h2>Edit Profile</h2>
      
      {avatarPreview && (
        <div className="avatar-preview">
          <img src={avatarPreview} alt="Profile" onError={(e) => e.target.src = '/src/assets/UserLogo.jpg'} />
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Avatar URL (e.g., https://i.pravatar.cc/150?img=1)"
          value={avatarUrl}
          onChange={handleAvatarChange}
        />
        <input
          type="password"
          placeholder="New Password (leave blank to keep current)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
        />
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Update Profile'}</button>
      </form>
      {message ? <p style={{ color: 'green', marginTop: 8 }}>{message}</p> : null}
      {error ? <p style={{ color: 'red', marginTop: 8 }}>{error}</p> : null}
    </div>
  );
};

export default EditProfilePage;
