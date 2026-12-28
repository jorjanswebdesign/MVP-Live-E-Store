'use client';
import {useEffect,useRef,useState} from 'react';
import {supabase} from '../../lib/supabase';
export default function Live(){
  const [videos,setVideos]=useState([]); const [index,setIndex]=useState(0);
  const [muted,setMuted]=useState(true); const mutedRef=useRef(true); const ref=useRef(null); function enableAudio(){mutedRef.current=false;setMuted(false);const v=ref.current;if(v){v.muted=false;v.volume=1;v.play().catch(()=>{});}}
  useEffect(()=>{(async()=>{
    let {data}=await supabase.from('mvp_live_videos').select('*')
      .eq('is_active',true).order('created_at',{ascending:true}).limit(3);
    if(!data?.length){
      const r=await supabase.from('mvp_live_videos').select('*')
        .order('created_at',{ascending:false}).limit(3);
      data=r.data;
    }
    setVideos(data||[]);
  })()},[]);
  useEffect(()=>{
    window.addEventListener('pointerdown',enableAudio);
    window.addEventListener('touchstart',enableAudio);
    return ()=>{window.removeEventListener('pointerdown',enableAudio);window.removeEventListener('touchstart',enableAudio)};
  },[]);
  useEffect(()=>{
    const v=ref.current; if(!v)return;
    v.muted=mutedRef.current; v.volume=1;
    v.play().catch(()=>{});
  },[index,videos]);
  const current=videos[index];
  return <main className='wrap'>
    <h1>{current?.title||'Live Selling'}</h1>
    {current ? <div style={{position:'relative'}}>
      <video key={current.id} ref={ref} src={current.video_url}
        autoPlay muted playsInline controls preload='auto'
        onEnded={()=>setIndex((index+1)%videos.length)}
        style={{width:'100%',aspectRatio:'9/16',objectFit:'cover',borderRadius:16,background:'#000'}}/>
      <span style={{position:'absolute',top:12,left:12,background:'#FF1744',color:'#fff',padding:'6px 14px',borderRadius:999,fontWeight:900}}>● LIVE</span>
      <span style={{position:'absolute',top:12,right:12,background:'rgba(0,0,0,.6)',color:'#fff',padding:'6px 12px',borderRadius:999}}>
        {index+1} / {videos.length}
      </span>
      {muted && <div style={{position:'absolute',bottom:64,left:'50%',transform:'translateX(-50%)',background:'rgba(0,0,0,.7)',color:'#fff',padding:'10px 16px',borderRadius:999,fontWeight:900,whiteSpace:'nowrap'}}>
        🔊 Tap anywhere for sound
      </div>}
    <button onClick={enableAudio} style={{position:'absolute',bottom:16,right:12,background:'#FF1744',color:'#fff',border:0,padding:'12px 16px',borderRadius:999,fontWeight:900,zIndex:5}}>{muted?'🔊 Sound ON':'🔊 Sound is ON'}</button></div> : <div className='card'><p>No live video yet. Upload in /admin</p></div>}
    <div style={{display:'flex',gap:8,justifyContent:'center',marginTop:12}}>
      {videos.map((v,i)=><button key={v.id} onClick={()=>setIndex(i)}
        style={{width:14,height:14,borderRadius:'50%',border:0,background:i===index?'#FF1744':'#ccc'}}/>)}
    </div>
    <nav className='bottom'>
      <a href='/'>🏠<br/>Home</a><a href='/#shop'>🛍️<br/>Shop</a>
      <a href='/live'>📡<br/>Live Selling</a><a href='/profile'>👤<br/>Account</a>
    </nav>
  </main>
}

