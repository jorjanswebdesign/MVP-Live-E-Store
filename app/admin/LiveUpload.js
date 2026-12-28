'use client';
import {useEffect,useState} from 'react';
export default function LiveUpload(){
  const [file,setFile]=useState(null); const [title,setTitle]=useState('Eyeberry Live Selling');
  const [msg,setMsg]=useState(''); const [videos,setVideos]=useState([]);
  const [uploading,setUploading]=useState(false); const [progress,setProgress]=useState(0);
  async function load(){const r=await fetch('/api/admin/live'); const d=await r.json(); setVideos(d.videos||[])}
  useEffect(()=>{load()},[]);
  function upload(e){
    e.preventDefault(); if(!file)return setMsg('Select a video first');
    setUploading(true); setProgress(0); setMsg('Uploading direct to Supabase, do not close');
    const ext=(file.name.split('.').pop()||'mp4').toLowerCase();
    const path='live-'+Date.now()+'.'+ext;
    const base=process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const xhr=new XMLHttpRequest();
    xhr.open('POST',base+'/storage/v1/object/mvp-live-videos/'+path);
    xhr.setRequestHeader('apikey',anon);
    xhr.setRequestHeader('Authorization','Bearer '+anon);
    xhr.setRequestHeader('Content-Type',file.type||'video/mp4');
    xhr.setRequestHeader('x-upsert','false');
    xhr.upload.onprogress=(ev)=>{if(ev.lengthComputable)setProgress(Math.round(ev.loaded/ev.total*100))};
    xhr.onload=async()=>{
      if(xhr.status>=300){setUploading(false);setMsg('Storage error '+xhr.status+': '+xhr.responseText);return;}
      setMsg('Saving as active live loop...');
      const video_url=base+'/storage/v1/object/public/mvp-live-videos/'+path;
      const r=await fetch('/api/admin/live',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({title,video_url,storage_path:path})});
      const d=await r.json(); setUploading(false); setProgress(100);
      setMsg(r.ok?'✅ Uploaded and set as ACTIVE live loop. Open /live':'Error: '+d.error); load();
    };
    xhr.onerror=()=>{setUploading(false);setMsg('Network error. Check Supabase URL/anon key in Vercel ENV.')};
    xhr.send(file);
  }
  return <section className='admin-card'>
    <h2>🔴 Live Video Upload (Loop)</h2>
    <form onSubmit={upload}>
      <input className='admin-input' value={title} onChange={e=>setTitle(e.target.value)} disabled={uploading}/>
      <div className='upload-box'>
        <div style={{fontSize:42}}>🎬</div>
        <b>{file?file.name:'Choose live selling video'}</b>
        <p>MP4 recommended, short loop</p>
        <input type='file' accept='video/mp4,video/webm,video/quicktime' disabled={uploading}
          onChange={e=>setFile(e.target.files[0])} style={{width:'100%'}}/>
      </div>
      {uploading && <div>
        <div className='spinner'/>
        <b className='dots'>Uploading {progress}%</b>
        <div className='progress'><div className='progress-bar' style={{width:progress+'%'}}/></div>
        <p>Do not close this page.</p>
      </div>}
      <button className='admin-btn' disabled={uploading}>
        {uploading?'Uploading '+progress+'%...':'Upload and Set Active'}
      </button>
    </form>
    <p>{msg}</p>
    {videos.map(v=><div key={v.id} style={{marginTop:16}}>
      {v.is_active && <span className='active-tag'>● ACTIVE LIVE</span>}
      <h3>{v.title}</h3><button className='admin-btn' style={{marginBottom:10}} onClick={async()=>{await fetch('/api/admin/live',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'toggle',id:v.id,is_active:!v.is_active})});load();}}>{v.is_active?'Remove from 3-Video Loop':'Add to 3-Video Loop'}</button>
      <div style={{position:'relative'}}><video className='admin-video' src={v.video_url} autoPlay muted loop playsInline controls preload='auto'/><span style={{position:'absolute',top:10,left:10,background:'#FF1744',color:'#fff',padding:'5px 12px',borderRadius:999,fontWeight:900}}>● LIVE</span></div>
    </div>)}
  </section>
}



