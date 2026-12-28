'use client';
import {useEffect,useState} from 'react';
export default function LiveUpload(){
  const [file,setFile]=useState(null); const [title,setTitle]=useState('Eyeberry Live Selling');
  const [msg,setMsg]=useState(''); const [videos,setVideos]=useState([]);
  async function load(){const r=await fetch('/api/admin/live'); const d=await r.json(); setVideos(d.videos||[])}
  useEffect(()=>{load()},[]);
  async function upload(e){e.preventDefault(); if(!file)return setMsg('Select a video first');
    setMsg('Uploading... do not close');
    const fd=new FormData(); fd.append('file',file); fd.append('title',title);
    const r=await fetch('/api/admin/live',{method:'POST',body:fd}); const d=await r.json();
    setMsg(r.ok?'Uploaded and set as ACTIVE live loop. Open /live':'Error: '+d.error); load();
  }
  return <div className='card'><h3>Live Video Upload (Loop)</h3>
    <form onSubmit={upload}>
      <input value={title} onChange={e=>setTitle(e.target.value)} style={{width:'100%',padding:12,marginBottom:8}} />
      <input type='file' accept='video/mp4,video/webm,video/quicktime' onChange={e=>setFile(e.target.files[0])} style={{width:'100%',marginBottom:8}} />
      <button style={{width:'100%',padding:14}}>Upload and Set Active</button>
    </form>
    <p>{msg}</p>
    {videos.map(v=><div key={v.id} style={{marginTop:12}}><b>{v.is_active?'ACTIVE: ':''}{v.title}</b>
      <video src={v.video_url} controls muted loop playsInline style={{width:'100%',borderRadius:12}} /></div>)}
  </div>
}
