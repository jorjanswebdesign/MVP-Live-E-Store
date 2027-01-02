'use client';
import {useEffect,useState} from 'react';
import {supabase} from '../../lib/supabase';
export default function Profile(){
  const [user,setUser]=useState(null); const [form,setForm]=useState({full_name:'',phone:'',address:'',avatar_url:''}); const [msg,setMsg]=useState('');
  useEffect(()=>{(async()=>{
    const {data}=await supabase.auth.getUser(); setUser(data.user);
    if(data.user){const {data:p}=await supabase.from('mvp_customer_profiles').select('*').eq('id',data.user.id).maybeSingle();
      setForm({full_name:p?.full_name||data.user.user_metadata?.full_name||'',phone:p?.phone||data.user.user_metadata?.phone||'',address:p?.address||'',avatar_url:p?.avatar_url||''});}
    else{try{setForm(f=>({...f,...JSON.parse(localStorage.getItem('guest_profile')||'{}')}));}catch{}}
  })()},[]);
  function upload(e){const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=()=>setForm(f=>({...f,avatar_url:r.result}));r.readAsDataURL(file);}
  async function save(e){e.preventDefault();setMsg('Saving...');
    if(!user){localStorage.setItem('guest_profile',JSON.stringify(form));setMsg('Saved on this device. Login to save to your account.');return;}
    const {error}=await supabase.from('mvp_customer_profiles').upsert({id:user.id,email:user.email,...form,updated_at:new Date().toISOString()});
    setMsg(error?error.message:'Profile saved!');
  }
  return <main className='wrap'><h1>My Profile</h1>
    {!user&&<div className='card' style={{marginBottom:12}}><p>Guest mode</p><a href='/login'>📱 Login / Sign Up with Mobile + PIN</a></div>}
    <form className='card' onSubmit={save} style={{display:'grid',gap:12}}>
      <div style={{textAlign:'center'}}>{form.avatar_url ? <img src={form.avatar_url} style={{width:120,height:120,borderRadius:'50%',objectFit:'cover'}}/> : <div style={{fontSize:72}}>👤</div>}
      <p>{user?(user.user_metadata?.phone||form.phone):'Guest'}</p><input type='file' accept='image/*' onChange={upload}/></div>
      <label>Full Name<input value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})} style={{width:'100%',padding:12}}/></label>
      <label>Mobile Number<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder='09171234567' style={{width:'100%',padding:12}}/></label>
      <label>Address<textarea value={form.address} onChange={e=>setForm({...form,address:e.target.value})} style={{width:'100%',padding:12}}/></label>
      <button style={{padding:14}}>Save Profile</button><p>{msg}</p>
      {user&&<button type='button' onClick={async()=>{await supabase.auth.signOut();location.href='/'}}>Logout</button>}
    </form><nav className='bottom'><a href='/'>🏠<br/>Home</a><a href='/#shop'>🛍<br/>Shop</a><a href='/live'>🔴<br/>Live</a><a href='/profile'>👤<br/>Profile</a></nav></main>
}
