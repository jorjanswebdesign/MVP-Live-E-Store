import {createClient} from '@supabase/supabase-js';
import {cookies} from 'next/headers';
import {NextResponse} from 'next/server';
export const runtime='nodejs';
function db(){return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY)}
export async function GET(){
  const {data,error}=await db().from('mvp_products').select('*').order('capsules');
  return NextResponse.json({products:data||[],error:error?.message});
}
export async function POST(req){
  if(!cookies().get('admin')) return NextResponse.json({error:'unauthorized'},{status:401});
  const {id,image_url}=await req.json();
  const {data,error}=await db().from('mvp_products').update({image_url}).eq('id',id).select().single();
  if(error) return NextResponse.json({error:error.message},{status:500});
  return NextResponse.json({ok:true,product:data});
}
