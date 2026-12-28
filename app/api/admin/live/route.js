import {createClient} from '@supabase/supabase-js';
import {cookies} from 'next/headers';
import {NextResponse} from 'next/server';
export const runtime='nodejs';
function db(){return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY)}
export async function POST(req){
  if(!cookies().get('admin')) return NextResponse.json({error:'unauthorized'},{status:401});
  const b=await req.json(); const {title,video_url,storage_path}=b; if(b.action==='toggle'){const {error}=await db().from('mvp_live_videos').update({is_active:b.is_active}).eq('id',b.id); if(error)return NextResponse.json({error:error.message},{status:500}); return NextResponse.json({ok:true});}
  if(!video_url) return NextResponse.json({error:'no video_url'},{status:400});
  const supabase=db();
  
  const ins=await supabase.from('mvp_live_videos')
    .insert({title:title||'Live Selling',video_url,storage_path,is_active:true}).select().single();
  if(ins.error) return NextResponse.json({error:ins.error.message},{status:500});
  return NextResponse.json({ok:true,video:ins.data});
}
export async function GET(){
  const {data}=await db().from('mvp_live_videos').select('*').order('created_at',{ascending:false});
  return NextResponse.json({videos:data||[]});
}

