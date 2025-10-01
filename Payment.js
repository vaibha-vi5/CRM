// File: src/components/Payment.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';


export default function Payment(){
const { orderId } = useParams();
const navigate = useNavigate();
const [order, setOrder] = useState(null);
const [amount, setAmount] = useState('');
const [type, setType] = useState('advance');


useEffect(()=>{ api.getOrder(orderId).then(setOrder).catch(()=>{}); },[orderId]);


async function pay(e){
e.preventDefault();
try{
await api.pay({ order_id: orderId, amount: Number(amount), type });
alert('Payment recorded');
navigate(`/tracking/${orderId}`);
}catch(err){ alert(err.message || 'Payment failed'); }
}


if(!order) return <div>Loading order...</div>;
return (
<div className="card">
<h2>Payment for Order #{order.id}</h2>
<p className="muted">Product: {order.product_name} — Qty: {order.quantity}</p>
<form onSubmit={pay}>
<label>Amount</label>
<input value={amount} onChange={e=>setAmount(e.target.value)} type="number" required />
<label>Type</label>
<select value={type} onChange={e=>setType(e.target.value)}>
<option value="advance">Advance</option>
<option value="remaining">Remaining</option>
</select>
<button className="btn" type="submit">Pay</button>
</form>
</div>
);
}