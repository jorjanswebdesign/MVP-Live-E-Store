'use client';
import {useEffect,useState} from 'react';
import {supabase} from '../../../lib/supabase';
export default function Callback(){
  const [msg,setMsg]=useState('Logging you in...');
  useEffect(()=>{ (async()=>{
    const {data,error}=await supabase.auth.getSession();
    if(error){setMsg(error.message);return;}
    if(data.session){window.location.href='/';}
    else{setMsg('No session. Go back to /login');}
  })(); },[]);
  return <main className='wrap'><div className='card'><p>{msg}</p></div></main>
}
