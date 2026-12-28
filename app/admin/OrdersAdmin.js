'use client';
import {useEffect,useState} from 'react';
export default function OrdersAdmin(){
  const [orders,setOrders]=useState([]); const [msg,setMsg]=useState('');
  async function load(){const r=await fetch('/api/admin/orders');const d=await r.json();setOrders(d.orders||[]);if(d.error)setMsg(d.error)}
  useEffect(()=>{load()},[]);
  async function setStatus(id,status){
    const r=await fetch('/api/admin/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,status})});
    setMsg(r.ok?'✅ Order updated':'Error updating order'); load();
  }
  return <section className='admin-card' id='orders'><h2>🧾 Orders Control</h2><p>{msg}</p>
    {!orders.length&&<p>No orders yet.</p>}
    {orders.map(o=><div key={o.id} style={{borderTop:'1px solid #E6EEF9',padding:'12px 0'}}>
      <b>₱{o.total}</b> • {o.payment_method} • {new Date(o.created_at).toLocaleString()}
      <p>{o.customer_name||''} {o.phone||''}<br/>{o.address||''}</p>
      <p>{Array.isArray(o.items)?o.items.map(i=>i.name+' x1').join(', '):''}</p>
      <select className='admin-input' value={o.status||'pending'} onChange={e=>setStatus(o.id,e.target.value)}>
        <option>pending</option><option>confirmed</option><option>shipped</option><option>delivered</option><option>cancelled</option>
      </select>
    </div>)}
  </section>
}
