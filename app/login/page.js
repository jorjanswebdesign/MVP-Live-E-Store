'use client';
import {useState} from 'react';
import {supabase} from '../../lib/supabase';
function normPhone(v){let p=v.replace(/\D/g,'');if(p.startsWith('09'))p='63'+p.slice(1);if(p.startsWith('9')&&p.length===10)p='63'+p;return p;}
export default function Login(){
  const [mode,setMode]=useState('login'); const [name,setName]=useState(''); const [phone,setPhone]=useState(''); const [pin,setPin]=useState(''); const [msg,setMsg]=useState(''); const [busy,setBusy]=useState(false);
  async function submit(e){e.preventDefault(); const p=normPhone(phone);
    if(!/^639\d{9}$/.test(p))return setMsg('Enter valid mobile number, example 09171234567');
    if(!/^\d{6}$/.test(pin))return setMsg('PIN must be 6 numbers');
    setBusy(true); setMsg(mode==='signup'?'Creating account...':'Logging in...');
    const email=p+'@eyeberry.local'; const password='Eyeberry-'+pin+'-PIN';
    const r=mode==='signup'
      ? await supabase.auth.signUp({email,password,options:{data:{phone:p,full_name:name}}})
      : await supabase.auth.signInWithPassword({email,password});
    setBusy(false);
    if(r.error)return setMsg(r.error.message.includes('Invalid login')?'Wrong mobile number or PIN. If new, tap Create Account.':r.error.message);
    if(mode==='signup'&&!r.data.session)return setMsg('Account created but no session. Turn OFF Confirm email in Supabase Authentication settings, then login.');
    if(mode==='signup'&&r.data.user)await supabase.from('mvp_customer_profiles').upsert({id:r.data.user.id,email,phone:p,full_name:name,updated_at:new Date().toISOString()});
    location.href='/profile';
  }
  return <main className='wrap'><h1>{mode==='signup'?'Create Account':'Customer Login'}</h1>
    <form className='card' onSubmit={submit} style={{display:'grid',gap:12}}>
      <p>Use your mobile number + 6-digit PIN. No Google, no email needed.</p>
      {mode==='signup'&&<label>Full Name<input value={name} onChange={e=>setName(e.target.value)} required style={{width:'100%',padding:14,fontSize:17}}/></label>}
      <label>Mobile Number<input value={phone} onChange={e=>setPhone(e.target.value)} inputMode='tel' placeholder='09171234567' required style={{width:'100%',padding:14,fontSize:17}}/></label>
      <label>6-Digit PIN<input value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,'').slice(0,6))} inputMode='numeric' type='password' placeholder='••••••' required style={{width:'100%',padding:14,fontSize:17,letterSpacing:6}}/></label>
      <button disabled={busy} style={{padding:16,fontSize:18}}>{busy?'Please wait...':mode==='signup'?'Create Account':'Login'}</button>
      <p>{msg}</p>
      <button type='button' onClick={()=>{setMode(mode==='signup'?'login':'signup');setMsg('');}} style={{background:'none',border:0,color:'#071A4A',fontWeight:800}}>
        {mode==='signup'?'Already have account? Login':'New customer? Create Account'}
      </button>
      <a href='/' style={{textAlign:'center'}}>Continue as Guest</a>
    </form><nav className='bottom'><a href='/'>🏠<br/>Home</a><a href='/#shop'>🛍<br/>Shop</a><a href='/live'>📡<br/>Live Selling</a><a href='/profile'>👤<br/>Account</a></nav></main>
}
