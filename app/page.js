'use client'
import {useEffect,useState} from 'react';import {supabase,PRODUCTS} from '../lib/supabase'
export default function Home(){
 const [theme,setTheme]=useState('premium');const [cart,setCart]=useState([]);const [user,setUser]=useState(null);const [products,setProducts]=useState(PRODUCTS)
 useEffect(()=>{document.documentElement.dataset.theme=theme==='senior'?'senior':'';localStorage.setItem('eyeberry-theme',theme)},[theme])
 useEffect(()=>{const t=localStorage.getItem('eyeberry-theme');if(t)setTheme(t);
  supabase.auth.getUser().then(({data})=>setUser(data.user));
  supabase.from('mvp_products').select('*').eq('is_active',true).then(({data})=>{if(data?.length)setProducts(data)})},[])
 const total=cart.reduce((s,i)=>s+i.price,0)
 async function google(){await supabase.auth.signInWithOAuth({provider:'google',options:{queryParams:{prompt:'select_account'},redirectTo:location.origin+'/auth/callback'}})}
 async function checkout(){if(!cart.length)return alert('Add to basket muna');
   await supabase.from('mvp_orders').insert({user_id:user?.id||null,items:cart,total,payment_method:'COD'});
   alert('Order placed! COD Total ₱'+total);setCart([])}
 return <div>
  <header className='header'><div className='logo'>Eyeberry <span>GOLD</span></div>
  <button className='toggle' onClick={()=>setTheme(theme==='premium'?'senior':'premium')}>{theme==='premium'?'👴 Senior Mode':'🫐 Premium Mode'}</button></header>
  <main className='wrap'>
   <div style={{display:'flex',justifyContent:'space-between',marginTop:12}}><b>Hi, Ka-Eyeberry! 👋</b>
   {user?<span>{user.email}</span>:<button onClick={google}>Sign in with Google</button>}</div>
   <section className='hero'><span className='live'>● LIVE SELLING</span><h1>Klaro ang Paningin,</h1><p>with Lutein, Bilberry & Eyebright</p>
   <p>Para sa mas malinaw na paningin araw-araw.</p><a className='btn gold' href='#shop'>Shop Now →</a></section>
   <h2 id='shop'>Best Sellers</h2><div className='grid'>
   {products.map(p=><div className='card' key={p.id}><div style={{fontSize:52,textAlign:'center'}}>🫐</div><b>{p.name}</b><p>{p.capsules} Capsules</p>
   <div className='price'>₱{p.price}</div><s>₱{p.compare_price}</s>
   <button className='btn' onClick={()=>setCart([...cart,p])}>Add to Basket</button></div>)}
   </div>
   <section className='card' style={{marginTop:16}}><h3>Basket ({cart.length})</h3>{cart.map((i,x)=><p key={x}>{i.name} {i.capsules}caps - ₱{i.price}</p>)}
   <h3>Total: ₱{total}</h3><button className='btn' onClick={checkout}>Checkout • COD</button></section>
  </main>
  <nav className='bottom'><a href='/'>🏠<br/>Home</a><a href='#shop'>🛍️<br/>Shop</a><a href='/live'>🔴<br/>Live</a><a href='/profile'>👤<br/>Profile</a></nav>
 </div>}




