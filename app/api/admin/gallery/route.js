import {createClient} from '@supabase/supabase-js';
import {cookies} from 'next/headers';
import {NextResponse} from 'next/server';
export const runtime='nodejs';
function db(){return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY)}
export async function GET(){
  const {data,error}=await db().from('mvp_gallery').select('*').order('created_at',{ascending:false});
  return NextResponse.json({gallery:data||[],error:error?.message});
}
export async function POST(req){
  if(!cookies().get('admin')) return NextResponse.json({error:'unauthorized'},{status:401});
  const b=await req.json(); const supabase=db(); let r;
  if(b.action==='delete') r=await supabase.from('mvp_gallery').delete().eq('id',b.id);
  else if(b.action==='toggle') r=await supabase.from('mvp_gallery').update({is_active:b.is_active}).eq('id',b.id);
  else r=await supabase.from('mvp_gallery').insert({title:b.title||'',image_url:b.image_url,storage_path:b.storage_path}).select().single();
  if(r.error) return NextResponse.json({error:r.error.message},{status:500});
  return NextResponse.json({ok:true});
}
