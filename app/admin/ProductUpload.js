'use client';
import {useEffect,useState} from 'react';
export default function ProductUpload(){
  const [products,setProducts]=useState([]); const [msg,setMsg]=useState('');
  const [uploadingId,setUploadingId]=useState(null); const [progress,setProgress]=useState(0);
  async function load(){const r=await fetch('/api/admin/products'); const d=await r.json(); setProducts(d.products||[]); if(d.error)setMsg(d.error)}
  useEffect(()=>{load()},[]);
  function upload(product,file){
    if(!file)return; setUploadingId(product.id); setProgress(0); setMsg('Uploading image for '+product.name);
    const ext=(file.name.split('.').pop()||'jpg').toLowerCase();
    const path=product.slug+'-'+Date.now()+'.'+ext;
    const base=process.env.NEXT_PUBLIC_SUPABASE_URL; const anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const xhr=new XMLHttpRequest();
    xhr.open('POST',base+'/storage/v1/object/mvp-product-images/'+path);
    xhr.setRequestHeader('apikey',anon); xhr.setRequestHeader('Authorization','Bearer '+anon);
    xhr.setRequestHeader('Content-Type',file.type||'image/jpeg'); xhr.setRequestHeader('x-upsert','false');
    xhr.upload.onprogress=e=>{if(e.lengthComputable)setProgress(Math.round(e.loaded/e.total*100))};
    xhr.onload=async()=>{
      if(xhr.status>=300){setUploadingId(null);setMsg('Storage error '+xhr.status+': '+xhr.responseText);return;}
      const image_url=base+'/storage/v1/object/public/mvp-product-images/'+path;
      const r=await fetch('/api/admin/products',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({id:product.id,image_url})});
      const d=await r.json(); setUploadingId(null); setProgress(100);
      setMsg(r.ok?'✅ Product image saved. Refresh homepage.':'Error: '+d.error); load();
    };
    xhr.onerror=()=>{setUploadingId(null);setMsg('Network error')};
    xhr.send(file);
  }
  return <section className='admin-card'>
    <h2>🫐 Product Images</h2><p>{msg}</p>
    {products.map(p=><div key={p.id} style={{borderTop:'1px solid #E6EEF9',padding:'14px 0'}}>
      <b>{p.name}</b><p>{p.capsules} Capsules • ₱{p.price} • {p.slug}</p>
      {p.image_url ? <img src={p.image_url} style={{width:'100%',height:180,objectFit:'cover',borderRadius:14}}/>
      : <div className='upload-box'>No image yet</div>}
      {uploadingId===p.id && <div><div className='spinner'/><b className='dots'>Uploading {progress}%</b>
        <div className='progress'><div className='progress-bar' style={{width:progress+'%'}}/></div></div>}
      <input type='file' accept='image/*' disabled={uploadingId===p.id}
        onChange={e=>upload(p,e.target.files[0])} style={{width:'100%',marginTop:10}}/>
    </div>)}
    {!products.length && <p>No products found in mvp_products.</p>}
  </section>
}
