import {createClient} from '@supabase/supabase-js';
import {cookies} from 'next/headers';
import {NextResponse} from 'next/server';
export const runtime='nodejs';
function db(){return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY)}
export async function POST(req){
  if(!cookies().get('admin')) return NextResponse.json({error:'unauthorized'},{status:401});
  const form=await req.formData(); const file=form.get('file'); const title=form.get('title')||'Live Selling';
  if(!file||typeof file==='string') return NextResponse.json({error:'no file'},{status:400});
  const ext=(file.name.split('.').pop()||'mp4').toLowerCase();
  const path=`live-${Date.now()}.${ext}`; const supabase=db();
  const buf=Buffer.from(await file.arrayBuffer());
  const up=await supabase.storage.from('mvp-live-videos').upload(path,buf,{contentType:file.type||'video/mp4',upsert:false});
  if(up.error) return NextResponse.json({error:up.error.message},{status:500});
  const {data:pub}=supabase.storage.from('mvp-live-videos').getPublicUrl(path);
  await supabase.from('mvp_live_videos').update({is_active:false}).eq('is_active',true);
  const ins=await supabase.from('mvp_live_videos').insert({title,video_url:pub.publicUrl,storage_path:path,is_active:true}).select().single();
  if(ins.error) return NextResponse.json({error:ins.error.message},{status:500});
  return NextResponse.json({ok:true,video:ins.data});
}
export async function GET(){
  const {data}=await db().from('mvp_live_videos').select('*').order('created_at',{ascending:false});
  return NextResponse.json({videos:data||[]});
}
