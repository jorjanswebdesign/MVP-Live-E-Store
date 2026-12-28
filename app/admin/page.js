import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import LiveUpload from './LiveUpload';
import ProductUpload from './ProductUpload';
import OrdersAdmin from './OrdersAdmin';
export default function A(){
  if(!cookies().get('admin')) redirect('/admin/login');
  return <main className='admin-wrap'>
    <header className='admin-head'>
      <h1>Eyeberry CMS Admin</h1>
      <p>Live selling, products, and orders</p>
      <a href='/live' target='_blank' rel='noreferrer' style={{color:'#FFD54F',fontWeight:900}}>View Live Page ›</a>
    </header>
    <div id='live'><LiveUpload/></div><ProductUpload/><OrdersAdmin/>
    
    <section className='admin-card'><h2>🧾 Orders</h2><p>View in Supabase: <b>mvp_orders</b></p></section>
  <nav className='admin-bottom'><a href='/admin'>🏠<br/>Dashboard</a><a href='#live'>🔴<br/>Live</a><a href='#products'>🫐<br/>Products</a><a href='/admin/gallery'>🖼️<br/>Gallery</a><a href='#orders'>🧾<br/>Orders</a><a href='/?admin_preview=1'>👁<br/>View Store</a></nav></main>
}





