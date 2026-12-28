import {createClient} from '@supabase/supabase-js';
import {cookies} from 'next/headers';
import {NextResponse} from 'next/server';
export const runtime='nodejs';
function db(){return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY)}
export async function GET(){
  if(!cookies().get('admin')) return NextResponse.json({error:'unauthorized'},{status:401});
  const {data,error}=await db().from('mvp_orders').select('*').order('created_at',{ascending:false}).limit(50);
  return NextResponse.json({orders:data||[],error:error?.message});
}
export async function POST(req){
  if(!cookies().get('admin')) return NextResponse.json({error:'unauthorized'},{status:401});
  const {id,status}=await req.json();
  const {error}=await db().from('mvp_orders').update({status}).eq('id',id);
  if(error) return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({ok:true});
}
