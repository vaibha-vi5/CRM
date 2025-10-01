import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/api';


export default function Tracking(){
const { orderId } = useParams();
const [order, setOrder] = useState(null);
useEffect(()=>{ api.getOrder(orderId).then(setOrder).catch(()=>{}); },[orderId]);
if(!order) return <div>Loading...</div>;
return (
<div className="card">
<h2>Order Status: #{order.id}</h2>
<p className="muted">Status: {order.status}</p>
<p>Placed: {order.date}</p>
<p>Product: {order.product_name}</p>
</div>
);
}