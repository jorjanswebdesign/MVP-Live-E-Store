'use client';
import {useEffect,useState} from 'react';
export default function ProductUpload(){
  const [products,setProducts]=useState([]);
  const [gallery,setGallery]=useState([]);
  const [picker,setPicker]=useState(null);
  const [msg,setMsg]=useState('');
  const [form,setForm]=useState({name:'',slug:'',price:'',compare_price:'',capsules:'',description:'',image_url:''});
  async function load(){
    const r=await fetch('/api/admin/products'); const d=await r.json(); setProducts(d.products||[]);
    const g=await fetch('/api/admin/gallery'); const gd=await g.json(); setGallery(gd.gallery||[]);
  }
  useEffect(()=>{load()},[]);
  async function api(body){
    const r=await fetch('/api/admin/products',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    const d=await r.json(); setMsg(r.ok?'✅ Saved':'Error: '+d.error); load(); return r.ok;
  }
  function edit(i,k,v){const a=[...products]; a[i][k]=v; setProducts(a);}
  return <section className='admin-card' id='products'>
    <h2>🫐 Products Full Control</h2><p>{msg}</p>
    {products.map((p,i)=><div key={p.id} style={{borderTop:'1px solid #E6EEF9',padding:'16px 0'}}>
      {p.image_url
        ? <img src={p.image_url} style={{width:'100%',height:190,objectFit:'cover',borderRadius:14}}/>
        : <div className='upload-box'>No image yet</div>}
      <input className='admin-input' value={p.name||''} onChange={e=>edit(i,'name',e.target.value)}/>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
        <label>Price<input className='admin-input' type='number' value={p.price||''} onChange={e=>edit(i,'price',e.target.value)}/></label>
        <label>Compare<input className='admin-input' type='number' value={p.compare_price||''} onChange={e=>edit(i,'compare_price',e.target.value)}/></label>
        <label>Capsules<input className='admin-input' type='number' value={p.capsules||''} onChange={e=>edit(i,'capsules',e.target.value)}/></label>
        <label>Active
          <select className='admin-input' value={p.is_active?'yes':'no'} onChange={e=>edit(i,'is_active',e.target.value==='yes')}>
            <option value='yes'>Yes</option><option value='no'>No</option>
          </select>
        </label>
      </div>
      <textarea className='admin-input' value={p.description||''} onChange={e=>edit(i,'description',e.target.value)}/>
      <button className='admin-btn' onClick={()=>api({...p,action:'update'})}>Save Product</button>

      <div className='upload-box'>
        <b>Product Image from Gallery</b>
        <button className='admin-btn' style={{marginTop:10}} onClick={()=>setPicker(picker===p.id?null:p.id)}>
          🖼️ {picker===p.id?'Close Gallery':'Choose from Product Gallery'}
        </button>
        {picker===p.id && <div>
          {!gallery.length && <p>No gallery images. Go to Gallery tab and upload first.</p>}
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8,marginTop:12}}>
            {gallery.filter(g=>g.is_active).map(g=>
              <img key={g.id} src={g.image_url} title={g.title||''}
                onClick={async()=>{await api({...p,action:'update',image_url:g.image_url}); setPicker(null);}}
                style={{width:'100%',height:90,objectFit:'cover',borderRadius:12,cursor:'pointer',
                  border:p.image_url===g.image_url?'4px solid #1456D9':'2px solid #DCE8FF'}}/>
            )}
          </div>
          <a href='/admin/gallery' style={{display:'block',marginTop:12,fontWeight:900}}>⬆ Upload more in Gallery</a>
        </div>}
      </div>

      <button onClick={()=>{if(confirm('Delete this product?'))api({action:'delete',id:p.id})}}
        style={{width:'100%',padding:12,borderRadius:999,border:'2px solid #FF1744',background:'#fff',color:'#FF1744',fontWeight:900}}>
        Delete Product
      </button>
    </div>)}
    <h3>Add New Product</h3>
    {['name','slug','price','compare_price','capsules','description'].map(k=>
      <input key={k} className='admin-input' placeholder={k} value={form[k]}
        onChange={e=>setForm({...form,[k]:e.target.value})}/>)}
    <div className='upload-box'>
      <b>New Product Image from Gallery</b>
      {form.image_url && <img src={form.image_url} style={{width:'100%',height:160,objectFit:'cover',borderRadius:14,marginTop:10}}/>}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8,marginTop:12}}>
        {gallery.filter(g=>g.is_active).map(g=>
          <img key={g.id} src={g.image_url} onClick={()=>setForm({...form,image_url:g.image_url})}
            style={{width:'100%',height:90,objectFit:'cover',borderRadius:12,cursor:'pointer',
              border:form.image_url===g.image_url?'4px solid #1456D9':'2px solid #DCE8FF'}}/>
        )}
      </div>
      {!gallery.length && <p>No gallery images yet. Upload in Gallery tab first.</p>}
    </div>
    <button className='admin-btn' onClick={()=>api({...form,action:'create'})}>+ Add Product</button>
  </section>
}

