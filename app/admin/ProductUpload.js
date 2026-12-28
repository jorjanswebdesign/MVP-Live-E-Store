'use client';
import {useEffect,useState} from 'react';
export default function ProductUpload(){
  const [products,setProducts]=useState([]); const [files,setFiles]=useState({});
  const [msg,setMsg]=useState(''); const [busy,setBusy]=useState(null); const [progress,setProgress]=useState(0);
  const [form,setForm]=useState({name:'',slug:'',price:'',compare_price:'',capsules:'',description:''});
  async function load(){const r=await fetch('/api/admin/products');const d=await r.json();setProducts(d.products||[])}
  useEffect(()=>{load()},[]);
  async function api(body){const r=await fetch('/api/admin/products',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json();setMsg(r.ok?'✅ Saved':'Error: '+d.error);load();return r.ok}
  function upload(p){
    const file=files[p.id]; if(!file)return setMsg('Choose image first for '+p.name);
    setBusy(p.id);setProgress(0);setMsg('Uploading image...');
    const path=p.slug+'-'+Date.now()+'.'+(file.name.split('.').pop()||'jpg');
    const base=process.env.NEXT_PUBLIC_SUPABASE_URL,anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const xhr=new XMLHttpRequest();
    xhr.open('POST',base+'/storage/v1/object/mvp-product-images/'+path);
    xhr.setRequestHeader('apikey',anon);xhr.setRequestHeader('Authorization','Bearer '+anon);
    xhr.setRequestHeader('Content-Type',file.type||'image/jpeg');
    xhr.upload.onprogress=e=>{if(e.lengthComputable)setProgress(Math.round(e.loaded/e.total*100))};
    xhr.onload=async()=>{setBusy(null);
      if(xhr.status>=300)return setMsg('Storage error '+xhr.status+': '+xhr.responseText);
      await api({...p,action:'update',image_url:base+'/storage/v1/object/public/mvp-product-images/'+path});
    };
    xhr.send(file);
  }
  return <section className='admin-card' id='products'>
    <h2>🫐 Products Full Control</h2><p>{msg}</p>
    {products.map((p,i)=><div key={p.id} style={{borderTop:'1px solid #E6EEF9',padding:'16px 0'}}>
      {p.image_url?<img src={p.image_url} style={{width:'100%',height:190,objectFit:'cover',borderRadius:14}}/>:<div className='upload-box'>No image yet</div>}
      <input className='admin-input' value={p.name} onChange={e=>{const a=[...products];a[i].name=e.target.value;setProducts(a)}}/>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
        <label>Price<input className='admin-input' type='number' value={p.price} onChange={e=>{const a=[...products];a[i].price=e.target.value;setProducts(a)}}/></label>
        <label>Compare<input className='admin-input' type='number' value={p.compare_price||''} onChange={e=>{const a=[...products];a[i].compare_price=e.target.value;setProducts(a)}}/></label>
        <label>Capsules<input className='admin-input' type='number' value={p.capsules||''} onChange={e=>{const a=[...products];a[i].capsules=e.target.value;setProducts(a)}}/></label>
        <label>Active<select className='admin-input' value={p.is_active?'yes':'no'} onChange={e=>{const a=[...products];a[i].is_active=e.target.value==='yes';setProducts(a)}}><option value='yes'>Yes</option><option value='no'>No</option></select></label>
      </div>
      <textarea className='admin-input' value={p.description||''} onChange={e=>{const a=[...products];a[i].description=e.target.value;setProducts(a)}}/>
      <button className='admin-btn' onClick={()=>api({...p,action:'update'})}>Save Product</button>
      <div className='upload-box'>
        <input type='file' accept='image/*' onChange={e=>setFiles({...files,[p.id]:e.target.files[0]})} style={{width:'100%'}}/>
        {busy===p.id&&<div><div className='spinner'/><b>Uploading {progress}%</b><div className='progress'><div className='progress-bar' style={{width:progress+'%'}}/></div></div>}
        <button className='admin-btn' style={{marginTop:10}} disabled={busy===p.id} onClick={()=>upload(p)}>
          {busy===p.id?'Uploading '+progress+'%...':'⬆ Upload Product Image'}
        </button>
      </div>
      <button onClick={()=>{if(confirm('Delete this product?'))api({action:'delete',id:p.id})}} style={{width:'100%',padding:12,borderRadius:999,border:'2px solid #FF1744',background:'#fff',color:'#FF1744',fontWeight:900}}>Delete Product</button>
    </div>)}
    <h3>Add New Product</h3>
    {['name','slug','price','compare_price','capsules','description'].map(k=>
      <input key={k} className='admin-input' placeholder={k} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>)}
    <button className='admin-btn' onClick={()=>api({...form,action:'create'})}>+ Add Product</button>
  </section>
}
