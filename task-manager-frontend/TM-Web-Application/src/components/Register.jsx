import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await API.post('/auth/register', form);
      alert('✅ Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <h2>✨ Create Account</h2>
      {error && <div className="error-message">❌ {error}</div>}
      <form onSubmit={submit}>
        <div className="form-group">
          <label>👤 Full Name</label>
          <input
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="Enter your full name"
            required
            autoComplete="name"
          />
        </div>
        <div className="form-group">
          <label>📧 Email Address</label>
          <input
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="Enter your email"
            type="email"
            required
            autoComplete="email"
          />
        </div>
        <div className="form-group">
          <label>🔒 Password</label>
          <input
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            placeholder="Minimum 6 characters"
            type="password"
            minLength={6}
            required
            autoComplete="new-password"
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? '⏳ Creating Account...' : '🚀 Register'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/login')}>
          🔐 Already have an account? Login
        </button>
      </form>
    </div>
  );
}
