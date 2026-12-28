'use client';
import {useEffect,useState} from 'react';
export default function GalleryUpload(){
  const [gallery,setGallery]=useState([]); const [files,setFiles]=useState([]);
  const [title,setTitle]=useState(''); const [msg,setMsg]=useState('');
  const [uploading,setUploading]=useState(false); const [progress,setProgress]=useState(0); const [current,setCurrent]=useState('');
  async function load(){const r=await fetch('/api/admin/gallery');const d=await r.json();setGallery(d.gallery||[]);if(d.error)setMsg(d.error)}
  useEffect(()=>{load()},[]);
  async function api(body){await fetch('/api/admin/gallery',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});load()}
  async function uploadAll(){
    if(!files.length)return setMsg('Choose image/s first');
    setUploading(true);
    for(let i=0;i<files.length;i++){
      const file=files[i]; setCurrent(file.name); setProgress(0);
      await new Promise((resolve)=>{
        const path='gallery-'+Date.now()+'-'+i+'.'+(file.name.split('.').pop()||'jpg');
        const base=process.env.NEXT_PUBLIC_SUPABASE_URL,anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        const xhr=new XMLHttpRequest();
        xhr.open('POST',base+'/storage/v1/object/mvp-gallery/'+path);
        xhr.setRequestHeader('apikey',anon);xhr.setRequestHeader('Authorization','Bearer '+anon);
        xhr.setRequestHeader('Content-Type',file.type||'image/jpeg');
        xhr.upload.onprogress=e=>{if(e.lengthComputable)setProgress(Math.round(e.loaded/e.total*100))};
        xhr.onload=async()=>{
          if(xhr.status<300) await api({title:title||file.name,storage_path:path,
            image_url:base+'/storage/v1/object/public/mvp-gallery/'+path});
          else setMsg('Storage error '+xhr.status+': '+xhr.responseText);
          resolve();
        };
        xhr.onerror=()=>{setMsg('Network error');resolve()};
        xhr.send(file);
      });
    }
    setUploading(false);setProgress(100);setMsg('✅ Gallery upload done');setFiles([]);load();
  }
  return <section className='admin-card'>
    <h2>🖼 Product Gallery</h2><p>{msg}</p>
    <input className='admin-input' placeholder='Gallery title (optional)' value={title} onChange={e=>setTitle(e.target.value)}/>
    <div className='upload-box'>
      <div style={{fontSize:42}}>🖼️</div>
      <b>{files.length?files.length+' image/s selected':'Choose product gallery images'}</b>
      <input type='file' accept='image/*' multiple style={{width:'100%',marginTop:10}}
        onChange={e=>setFiles([...e.target.files])}/>
    </div>
    {uploading&&<div><div className='spinner'/><b className='dots'>Uploading {current} {progress}%</b>
      <div className='progress'><div className='progress-bar' style={{width:progress+'%'}}/></div></div>}
    <button className='admin-btn' disabled={uploading} onClick={uploadAll}>
      {uploading?'Uploading '+progress+'%...':'⬆ Upload to Gallery'}
    </button>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginTop:18}}>
      {gallery.map(g=><div key={g.id}>
        <img src={g.image_url} style={{width:'100%',height:160,objectFit:'cover',borderRadius:14,opacity:g.is_active?1:.35}}/>
        <p><b>{g.title}</b></p>
        <button onClick={()=>api({action:'toggle',id:g.id,is_active:!g.is_active})} style={{width:'100%',padding:10,marginBottom:6}}>
          {g.is_active?'Hide':'Show'}
        </button>
        <button onClick={()=>{if(confirm('Delete gallery image?'))api({action:'delete',id:g.id})}}
          style={{width:'100%',padding:10,color:'#FF1744',border:'2px solid #FF1744',background:'#fff',borderRadius:999,fontWeight:900}}>Delete</button>
      </div>)}
    </div>
    {!gallery.length&&<p>No gallery images yet.</p>}
  </section>
}
