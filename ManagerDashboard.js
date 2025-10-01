import React, { useState, useEffect } from 'react';
import api from '../api/api';
import '../styles/main.css';

export default function ManagerDashboard() {
  // ---------- State ----------
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  // ---------- Fetch data ----------
  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.getProducts();
      setProducts(res);
    } catch (err) {
      console.error('Error fetching products', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await api.getOrders(); // all orders for manager
      setOrders(res);
    } catch (err) {
      console.error('Error fetching orders', err);
    }
  };

  // ---------- Handlers ----------
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await api.addProduct({ name, description, price, image });
      setName('');
      setDescription('');
      setPrice('');
      setImage('');
      fetchProducts();
    } catch (err) {
      console.error('Error adding product', err);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await api.deleteProduct(id);
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product', err);
    }
  };

  // ---------- JSX ----------
  return (
    <div className="dashboard">
      <h2>Manager Dashboard</h2>

      <div className="manager-form">
        <h3>Add Product</h3>
        <form onSubmit={handleAddProduct}>
          <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input placeholder="Price" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
          <input placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} />
          <button type="submit">Add Product</button>
        </form>
      </div>

      <h3>Product List</h3>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image || 'placeholder.png'} alt={product.name} className="product-image" />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p><b>Price:</b> ${product.price}</p>
              <button className="btn-delete" onClick={() => handleDeleteProduct(product.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="card">
  <h3>All Orders</h3>
  <div className="orders-table-container">
    <table className="orders-table">
      <thead>
        <tr>
          <th>Sr. No</th>
          <th>User Name</th>
          <th>Email</th>
          <th>Products</th>
          <th>Quantity</th>
          <th>Contact</th>
          <th>Address</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o, i) => (
          <tr key={o.id}>
            <td>{i + 1}</td>
            <td>{o.user_name}</td>
            <td>{o.email}</td>
            <td>{o.products}</td>
            <td>{o.quantity}</td>
            <td>{o.contact_no}</td>
            <td>{o.address}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

     

    </div>
  );
}
