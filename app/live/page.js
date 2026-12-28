import {supabase} from '../../lib/supabase';
export const dynamic='force-dynamic';
export default async function Live(){
  const {data}=await supabase.from('mvp_live_videos').select('*').eq('is_active',true).order('created_at',{ascending:false}).limit(1).maybeSingle();
  return <main className='wrap'><h1>{data?.title||'Live Selling'}</h1>
    {data ? <video src={data.video_url} autoPlay muted loop playsInline controls style={{width:'100%',aspectRatio:'9/16',objectFit:'cover',borderRadius:16,background:'#000'}} />
    : <div className='card'><p>No active live video yet. Upload in /admin</p></div>}
  </main>
}
