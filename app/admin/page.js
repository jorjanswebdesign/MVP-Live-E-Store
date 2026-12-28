import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';
import LiveUpload from './LiveUpload';
export default function A(){
  if(!cookies().get('admin')) redirect('/admin/login');
  return <main className='wrap'><h1>Eyeberry CMS Admin</h1>
    <LiveUpload/>
    <div className='card'><h3>Products</h3><p>Add/Edit in Supabase: mvp_products</p></div>
    <div className='card'><h3>Orders</h3><p>View in Supabase: mvp_orders</p></div>
  </main>
}
