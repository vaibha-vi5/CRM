import React, { useState, useEffect } from 'react';
import api from '../api/api';

export default function ClientOrders({ showOrders }) {
  const user = JSON.parse(localStorage.getItem('crm_user'));
  const [products, setProducts] = useState('');
  const [quantity, setQuantity] = useState('');
  const [address, setAddress] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (showOrders) fetchOrders();
  }, [showOrders]);

  const fetchOrders = async () => {
    try {
      const res = await api.getClientOrders(user.id);
      setOrders(res);
    } catch (err) {
      console.error('Error fetching orders', err);
    }
  };

  const submitOrder = async (e) => {
    e.preventDefault();
    try {
      const res = await api.addOrder({
        user_id: user.id,
        name: user.name,
        products,
        quantity,
        address,
        contact_no: contactNo
      });

      if (res.success) {
        setProducts('');
        setQuantity('');
        setAddress('');
        setContactNo('');
        alert('Order placed successfully!');
      } else {
        alert(res.message || 'Error placing order');
      }

      fetchOrders();
    } catch (err) {
      console.error(err);
      alert('Error placing order.');
    }
  };

  if (!showOrders) {
    // Show Order Form
    return (
      <div className="card">
        <h3>Place an Order</h3>
        <form onSubmit={submitOrder}>
          <input placeholder="Name" value={user.name} disabled />
          <input placeholder="Products (comma separated)" value={products} onChange={e => setProducts(e.target.value)} required />
          <input placeholder="Quantity (comma separated)" value={quantity} onChange={e => setQuantity(e.target.value)} required />
          <input placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} required />
          <input placeholder="Contact No" value={contactNo} onChange={e => setContactNo(e.target.value)} required />
          <button type="submit" className="btn">Confirm</button>
        </form>
      </div>
    );
  } else {
    // Show Orders List
    return (
      <div className="card">
        <h3>My Orders</h3>
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <ul>
            {orders.map((o, i) => (
              <li key={o.id}>
                {i + 1}. {o.products} | {o.quantity} | {o.created_at}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}
