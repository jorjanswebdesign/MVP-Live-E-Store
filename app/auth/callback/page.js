'use client';
import {useEffect,useState} from 'react';
import {supabase} from '../../../lib/supabase';
export default function Callback(){
  const [msg,setMsg]=useState('Signing in...');
  useEffect(()=>{(async()=>{
    const code=new URLSearchParams(location.search).get('code');
    if(code){const {error}=await supabase.auth.exchangeCodeForSession(code); if(error){setMsg(error.message);return;}}
    location.href='/';
  })()},[]);
  return <main className='wrap'><div className='card'><p>{msg}</p></div></main>
}
