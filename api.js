const BASE_URL = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

const api = {
  // ✅ AUTH
  login: (payload) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(res => {
      if (!res.ok) throw new Error('Login failed');
      return res.json();
    }),

  register: (payload) =>
    fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(res => {
      if (!res.ok) throw new Error('Registration failed');
      return res.json();
    }),

  // ✅ PRODUCTS
  getProducts: () => fetch(`${BASE_URL}/products/`).then(res => res.json()),

  addProduct: (payload) =>
    fetch(`${BASE_URL}/products/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(res => {
      if (!res.ok) throw new Error('Failed to add product');
      return res.json();
    }),

  deleteProduct: (id) =>
    fetch(`${BASE_URL}/products/delete/${id}`, {
      method: 'DELETE',
    }).then(res => {
      if (!res.ok) throw new Error('Failed to delete product');
      return res.json();
    }),

  // ✅ ORDERS
  addOrder: (payload) =>
    fetch(`${BASE_URL}/orders/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(res => res.json()),

  getClientOrders: (userId) =>
    fetch(`${BASE_URL}/orders/client/${userId}`)
      .then(res => res.json()),

  getOrders: () =>
    fetch(`${BASE_URL}/orders/`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch orders');
        return res.json();
      }),
};

export default api;
