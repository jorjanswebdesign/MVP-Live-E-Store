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
    setUploading(true); setProgress(0); setMsg('Uploading, do not close');
    const fd=new FormData(); fd.append('file',file); fd.append('title',title);
    const xhr=new XMLHttpRequest();
    xhr.open('POST','/api/admin/live');
    xhr.upload.onprogress=(ev)=>{if(ev.lengthComputable)setProgress(Math.round(ev.loaded/ev.total*100))};
    xhr.onload=()=>{
      setUploading(false);
      try{const d=JSON.parse(xhr.responseText);
        setMsg(xhr.status<300?'✅ Uploaded and set as ACTIVE live loop. Open /live':'Error: '+d.error);
      }catch{setMsg('Upload failed: '+xhr.status)}
      setProgress(100); load();
    };
    xhr.onerror=()=>{setUploading(false); setMsg('Network error. Try smaller MP4.');};
    xhr.send(fd);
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
      <h3>{v.title}</h3>
      <video className='admin-video' src={v.video_url} controls muted loop playsInline/>
    </div>)}
  </section>
}
