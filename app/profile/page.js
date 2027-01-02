'use client';
import {useEffect,useState} from 'react';
export default function Profile(){
  const [form,setForm]=useState({full_name:'',phone:'',address:'',avatar_url:''}); const [msg,setMsg]=useState('');
  useEffect(()=>{try{const p=JSON.parse(localStorage.getItem('guest_profile')||'{}');setForm(f=>({...f,...p}));}catch{}},[]);
  function upload(e){const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=()=>setForm(f=>({...f,avatar_url:r.result}));r.readAsDataURL(file);}
  function save(e){e.preventDefault();localStorage.setItem('guest_profile',JSON.stringify(form));setMsg('Profile saved on this device!');}
  return <main className='wrap'><h1>My Profile</h1>
    <form className='card' onSubmit={save} style={{display:'grid',gap:12}}>
      <div style={{textAlign:'center'}}>{form.avatar_url ? <img src={form.avatar_url} style={{width:120,height:120,borderRadius:'50%',objectFit:'cover'}}/> : <div style={{fontSize:72}}>👤</div>}<p>Guest</p><input type='file' accept='image/*' onChange={upload}/></div>
      <label>Full Name<input value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})} style={{width:'100%',padding:12}}/></label>
      <label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder='09xxxxxxxxx' style={{width:'100%',padding:12}}/></label>
      <label>Address<textarea value={form.address} onChange={e=>setForm({...form,address:e.target.value})} style={{width:'100%',padding:12}}/></label>
      <button style={{padding:14}}>Save Profile</button><p>{msg}</p>
    </form><nav className='bottom'><a href='/'>🏠<br/>Home</a><a href='/#shop'>🛍<br/>Shop</a><a href='/live'>🔴<br/>Live</a><a href='/profile'>👤<br/>Profile</a></nav></main>
}
