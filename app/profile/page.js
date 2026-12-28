'use client';
import {useEffect,useState} from 'react';
import {supabase} from '../../lib/supabase';
export default function Profile(){
  const [user,setUser]=useState(null); const [form,setForm]=useState({full_name:'',phone:'',address:'',avatar_url:''}); const [msg,setMsg]=useState('');
  useEffect(()=>{(async()=>{
    const {data}=await supabase.auth.getUser();
    if(!data.user){location.href='/login';return;}
    setUser(data.user);
    const {data:p}=await supabase.from('mvp_customer_profiles').select('*').eq('id',data.user.id).maybeSingle();
    setForm({full_name:p?.full_name||data.user.user_metadata?.full_name||'',phone:p?.phone||'',address:p?.address||'',avatar_url:p?.avatar_url||data.user.user_metadata?.avatar_url||''});
  })()},[]);
  async function upload(e){
    const file=e.target.files[0]; if(!file||!user)return; setMsg('Uploading picture...');
    const path=`${user.id}-${Date.now()}.${file.name.split('.').pop()}`;
    const {error}=await supabase.storage.from('mvp-avatars').upload(path,file,{upsert:true});
    if(error){setMsg(error.message);return;}
    const {data}=supabase.storage.from('mvp-avatars').getPublicUrl(path);
    setForm(f=>({...f,avatar_url:data.publicUrl})); setMsg('Picture uploaded. Click Save Profile.');
  }
  async function save(e){e.preventDefault(); setMsg('Saving...');
    const {error}=await supabase.from('mvp_customer_profiles').upsert({id:user.id,email:user.email,...form,updated_at:new Date().toISOString()});
    setMsg(error?error.message:'Profile saved!');
  }
  if(!user)return <main className='wrap'><p>Loading...</p></main>;
  return <main className='wrap'>
    <div style={{display:'flex',alignItems:'center',gap:12}}><h1>My Profile</h1></div>
    <form className='card' onSubmit={save} style={{display:'grid',gap:12}}>
      <div style={{textAlign:'center'}}>
        {form.avatar_url ? <img src={form.avatar_url} style={{width:120,height:120,borderRadius:'50%',objectFit:'cover'}}/> : <div style={{fontSize:72}}>👤</div>}
        <p>{user.email}</p>
        <input type='file' accept='image/*' onChange={upload}/>
      </div>
      <label>Full Name<input value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})} style={{width:'100%',padding:12}}/></label>
      <label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder='09xxxxxxxxx' style={{width:'100%',padding:12}}/></label>
      <label>Address<textarea value={form.address} onChange={e=>setForm({...form,address:e.target.value})} style={{width:'100%',padding:12}}/></label>
      <button style={{padding:14}}>Save Profile</button><p>{msg}</p>
    </form><nav className='bottom'><a href='/'>🏠<br/>Home</a><a href='/#shop'>🛍️<br/>Shop</a><a href='/live'>🔴<br/>Live</a><a href='/profile'>👤<br/>Profile</a></nav></main>
}

