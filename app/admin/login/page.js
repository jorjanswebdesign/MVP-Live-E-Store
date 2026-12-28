'use client'
export default function L(){async function s(e){e.preventDefault();const f=new FormData(e.target);
 const r=await fetch('/api/admin/login',{method:'POST',body:JSON.stringify({email:f.get('email'),password:f.get('password')})});
 if(r.ok)location.href='/admin';else alert('Wrong admin email/password')}
 return <main className='wrap'><h1>CMS Admin Login</h1><p>Use ADMIN_EMAIL / ADMIN_PASSWORD from Vercel ENV</p>
 <form onSubmit={s}><input name='email' placeholder='Admin Email' required/><input name='password' type='password' placeholder='Password' required/><button className='btn'>Login</button></form></main>}
