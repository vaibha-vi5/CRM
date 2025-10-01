import React, { useState } from 'react';        // useState comes from React
import { useNavigate } from 'react-router-dom'; // useNavigate comes from react-router-dom
import api from '../api/api';                  // import your api functions

export default function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.login({ email, password });
      const userData = { token: res.token, ...res.user };
      localStorage.setItem('crm_user', JSON.stringify(userData));
      setUser(userData); // <-- update App state

      if (res.user.role === 'manager') navigate('/manager');
      else navigate('/client');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  }

  return (
    <div className="card auth-card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />

        <label>Password</label>
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" required />

        <button className="btn" type="submit">Login</button>
        {error && <div className="error">{error}</div>}
      </form>
      <p>Don't have an account? <span className="link" onClick={() => navigate('/register')}>Register here</span></p>
    </div>
  );
}
