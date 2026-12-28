import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';

export default function A(){
  if(!cookies().get('admin')) redirect('/admin/login');
  return (
    <main className='wrap'>
      <h1>Eyeberry CMS Admin</h1>
      <div className='card'><h3>Products</h3><p>Add/Edit products in Supabase Table Editor: mvp_products, or extend this page with Supabase service role.</p></div>
      <div className='card'><h3>Orders</h3><p>View orders in Supabase: mvp_orders. Status: pending / shipped / delivered.</p></div>
      <div className='card'><h3>Live Selling</h3><p>Set live video URL in Supabase / ENV NEXT_PUBLIC_LIVE_URL</p></div>
    </main>
  );
}
