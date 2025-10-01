import React, { useEffect, useState } from 'react';
import api from '../api/api';
import '../styles/main.css';

export default function ProductList() {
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
      <h2>Products</h2>
      <div className="product-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image || 'placeholder.png'} alt={product.name} className="product-image" />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p><b>Price: </b>${product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
