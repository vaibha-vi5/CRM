import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('client');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError(null);
    try {
      await api.register({ name, email, password, role });
      alert('Registration Successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Registration failed');
    }
  }

  return (
    <div className="card auth-card">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} required />

        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" required />

        <label>Password</label>
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" required />

        <label>Role</label>
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option value="client">Client</option>
          <option value="manager">Manager</option>
        </select>

        <button className="btn" type="submit">Register</button>
        {error && <div className="error">{error}</div>}
      </form>
      <p>Already have an account? <span className="link" onClick={() => navigate('/login')}>Login here</span></p>
    </div>
  );
}
