import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await API.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      if (res.data.user) {
        localStorage.setItem('userName', res.data.user.name);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <h2>🔐 Welcome Back</h2>
      {error && <div className="error-message">❌ {error}</div>}
      <form onSubmit={submit}>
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
            placeholder="Enter your password"
            type="password"
            required
            autoComplete="current-password"
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? '⏳ Logging in...' : '🚀 Login'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/register')}>
          📝 Don't have an account? Register
        </button>
      </form>
    </div>
  );
}
