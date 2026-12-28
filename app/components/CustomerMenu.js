'use client';
import {useEffect,useState} from 'react';
import {supabase} from '../../lib/supabase';
export default function CustomerMenu(){
  const [open,setOpen]=useState(false); const [user,setUser]=useState(null); const [profile,setProfile]=useState(null);
  useEffect(()=>{(async()=>{
    const {data}=await supabase.auth.getUser(); setUser(data.user);
    if(data.user){const {data:p}=await supabase.from('mvp_customer_profiles').select('*').eq('id',data.user.id).maybeSingle(); setProfile(p);}
  })()},[]);
  const avatar=profile?.avatar_url||user?.user_metadata?.avatar_url;
  const name=profile?.full_name||user?.user_metadata?.full_name||user?.email||'Guest';
  return <>
    <button onClick={()=>setOpen(!open)} aria-label='Menu' style={{fontSize:26,background:'none',border:0,cursor:'pointer'}}>☰</button>
    {open && <div style={{position:'fixed',inset:0,zIndex:50}}>
      <div onClick={()=>setOpen(false)} style={{position:'absolute',inset:0,background:'rgba(0,0,0,.45)'}}/>
      <aside style={{position:'absolute',left:0,top:0,bottom:0,width:280,background:'#fff',padding:20,overflowY:'auto'}}>
        <div style={{textAlign:'center'}}>
          {avatar ? <img src={avatar} alt='Profile' style={{width:96,height:96,borderRadius:'50%',objectFit:'cover'}}/>
          : <div style={{width:96,height:96,borderRadius:'50%',background:'#ddd',margin:'auto',display:'grid',placeItems:'center',fontSize:36}}>👤</div>}
          <h3>{name}</h3><p>{user?.email||'Not logged in'}</p>
        </div>
        <nav style={{display:'grid',gap:12,marginTop:20}}>
          <a href='/'>🏠 Home</a><a href='/#shop'>🛍 Shop</a><a href='/live'>🔴 Live Selling</a>
          {user ? <><a href='/profile'>👤 My Profile</a>
          <button onClick={async()=>{await supabase.auth.signOut();location.href='/login'}}>Logout</button></>
          : <a href='/login'>🔐 Login with Google</a>}
        </nav>
      </aside>
    </div>}
  </>
}
