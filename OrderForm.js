// File: src/components/OrderForm.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';


export default function OrderForm(){
const { productId } = useParams();
const navigate = useNavigate();
const [product, setProduct] = useState(null);
const [qty, setQty] = useState(1);
const [customerName, setCustomerName] = useState('');
const [phone, setPhone] = useState('');
useEffect(()=>{ api.getProduct(productId).then(setProduct).catch(()=>{}); },[productId]);


async function submit(e){
e.preventDefault();
const user = JSON.parse(localStorage.getItem('crm_user'));
const payload = { user_id: user.id, product_id: productId, quantity: qty, customer_name: customerName, phone };
try{
const res = await api.createOrder(payload);
alert('Order created');
navigate(`/payment/${res.id}`);
}catch(err){ alert(err.message || 'Failed'); }
}


if(!product) return <div>Loading product...</div>;
return (
<div className="card">
<h2>Order: {product.name}</h2>
<form onSubmit={submit}>
<label>Quantity</label>
<input type="number" min="1" value={qty} onChange={e=>setQty(e.target.value)} />
<label>Your Name</label>
<input value={customerName} onChange={e=>setCustomerName(e.target.value)} required />
<label>Phone</label>
<input value={phone} onChange={e=>setPhone(e.target.value)} required />
<div className="row between">
<div className="price">Total: ₹{product.price * qty}</div>
<button className="btn" type="submit">Place Order</button>
</div>
</form>
</div>
);
}