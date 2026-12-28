import {createClient} from '@supabase/supabase-js';
import {cookies} from 'next/headers';
import {NextResponse} from 'next/server';
export const runtime='nodejs';
function db(){return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY)}
function auth(){return !!cookies().get('admin')}
export async function GET(){
  const {data,error}=await db().from('mvp_products').select('*').order('capsules');
  return NextResponse.json({products:data||[],error:error?.message});
}
export async function POST(req){
  if(!auth()) return NextResponse.json({error:'unauthorized'},{status:401});
  const b=await req.json(); const supabase=db(); let r;
  if(b.action==='create') r=await supabase.from('mvp_products').insert({
    name:b.name,slug:b.slug,price:Number(b.price),compare_price:Number(b.compare_price||0),
    capsules:Number(b.capsules||0),description:b.description||'',image_url:b.image_url||null,is_active:true}).select().single();
  else if(b.action==='delete') r=await supabase.from('mvp_products').delete().eq('id',b.id);
  else r=await supabase.from('mvp_products').update({
    name:b.name,price:Number(b.price),compare_price:Number(b.compare_price||0),
    capsules:Number(b.capsules||0),description:b.description||'',
    image_url:b.image_url,is_active:!!b.is_active}).eq('id',b.id).select().single();
  if(r.error) return NextResponse.json({error:r.error.message},{status:500});
  return NextResponse.json({ok:true,data:r.data});
}
