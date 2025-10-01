import { useState, useEffect } from 'react';
import ClientOrders from './ClientOrders';
import api from '../api/api';
import '../styles/main.css';

export default function ClientDashboard() {
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [showOrdersList, setShowOrdersList] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.getProducts();
      setProducts(res);
    } catch (err) {
      console.error('Error fetching products', err);
    }
  };

  return (
    <div className="dashboard">
      <h2>Client Dashboard</h2>

      {/* Buttons on top */}
      <div className="card" style={{ marginBottom: '20px', textAlign: 'center' }}>
        <button className="btn" onClick={() => { setShowOrderForm(true); setShowOrdersList(false); }}>
          Order Now
        </button>
        <button className="btn" style={{ marginLeft: '10px' }} onClick={() => { setShowOrdersList(true); setShowOrderForm(false); }}>
          My Orders
        </button>
      </div>

      {/* Product grid */}
      <h3>Available Products</h3>
<div className="product-grid">
  {products.map((product) => (
    <div className="product-card" key={product.id}>
      <img
        src={product.image || 'placeholder.png'}
        alt={product.name}
        className="product-image"
      />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p><b>Price:</b> ${product.price}</p>
      </div>
    </div>
  ))}
</div>


      {/* Order form or orders list */}
      {showOrderForm && <ClientOrders showOrders={false} />}
      {showOrdersList && <ClientOrders showOrders={true} />}
    </div>
  );
}
