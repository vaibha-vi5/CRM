// File: src/components/Invoice.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/api';


export default function Invoice(){
const { orderId } = useParams();
const [invoice, setInvoice] = useState(null);
useEffect(()=>{ api.invoice(orderId).then(setInvoice).catch(()=>{}); },[orderId]);
if(!invoice) return <div>Loading invoice...</div>;
return (
<div className="card">
<h2>Invoice for Order #{orderId}</h2>
<pre className="invoice-box">{JSON.stringify(invoice, null, 2)}</pre>
<a className="btn-link" href={invoice.file_path || '#'} download>Download</a>
</div>
);
}