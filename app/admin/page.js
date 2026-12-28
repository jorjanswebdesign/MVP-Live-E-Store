import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import LiveUpload from './LiveUpload';
export default function A(){
  if(!cookies().get('admin')) redirect('/admin/login');
  return <main className='admin-wrap'>
    <header className='admin-head'>
      <h1>Eyeberry CMS Admin</h1>
      <p>Live selling, products, and orders</p>
      <a href='/live' style={{color:'#FFD54F',fontWeight:900}}>View Live Page ›</a>
    </header>
    <LiveUpload/>
    <section className='admin-card'><h2>🫐 Products</h2><p>Add/Edit in Supabase: <b>mvp_products</b></p></section>
    <section className='admin-card'><h2>🧾 Orders</h2><p>View in Supabase: <b>mvp_orders</b></p></section>
  </main>
}
