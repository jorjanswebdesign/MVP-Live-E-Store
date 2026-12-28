import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import GalleryUpload from './GalleryUpload';
export default function GalleryPage(){
  if(!cookies().get('admin')) redirect('/admin/login');
  return <main className='admin-wrap'>
    <header className='admin-head'><h1>Product Gallery</h1><p>Upload product photos for the store</p></header>
    <GalleryUpload/>
    <nav className='admin-bottom'>
      <a href='/admin'>🏠<br/>Dashboard</a>
      <a href='/admin#live'>🔴<br/>Live</a>
      <a href='/admin#products'>🫐<br/>Products</a>
      <a href='/admin/gallery'>🖼️<br/>Gallery</a>
      <a href='/admin#orders'>🧾<br/>Orders</a>
      <a href='/?admin_preview=1'>👁<br/>View Store</a>
    </nav>
  </main>
}
