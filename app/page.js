'use client';
import {useEffect,useRef,useState} from 'react';
import {supabase,PRODUCTS} from '../lib/supabase';
export default function Home(){
  const [cart,setCart]=useState([]); const [user,setUser]=useState(null);
  const [products,setProducts]=useState(PRODUCTS); const [live,setLive]=useState(null); const [videos,setVideos]=useState([]); const [vIndex,setVIndex]=useState(0); const [preview,setPreview]=useState(false); const [logo,setLogo]=useState(0); const [sound,setSound]=useState(false); const [showLogin,setShowLogin]=useState(false); const liveRef=useRef(null); const LOGOS=['https://github.com/jorjanswebdesign/playstore-icon/blob/main/final-gold.png?raw=true','https://github.com/jorjanswebdesign/playstore-icon/blob/main/final-.png?raw=true','https://github.com/jorjanswebdesign/playstore-icon/blob/main/Kidney-care%20(1).png?raw=true','https://github.com/jorjanswebdesign/playstore-icon/blob/main/Vertigon-logo.png?raw=true','https://github.com/jorjanswebdesign/playstore-icon/blob/main/Yiling-box.png?raw=true'];
  useEffect(()=>{if(videos.length)setLive(videos[vIndex%videos.length])},[vIndex,videos]); useEffect(()=>{const v=liveRef.current;if(v){v.muted=!sound;v.volume=1;v.play().catch(()=>{});}},[live,sound]); useEffect(()=>{const t=setInterval(()=>setLogo(v=>(v+1)%5),8000);return ()=>clearInterval(t)},[]); useEffect(()=>{ setPreview(new URLSearchParams(location.search).get('admin_preview')==='1');
    supabase.auth.getUser().then(({data})=>setUser(data.user));
    supabase.from('mvp_products').select('*').eq('is_active',true).then(({data})=>{if(data?.length)setProducts(data)});
    supabase.from('mvp_live_videos').select('*').eq('is_active',true).limit(10).then(({data})=>{const s=[...(data||[])].sort(()=>Math.random()-0.5);setVideos(s);setLive(s[0]||null)});
  },[]);
  const total=cart.reduce((s,i)=>s+Number(i.price||0),0);
  async function google(){await supabase.auth.signInWithOAuth({provider:'google',options:{queryParams:{prompt:'select_account'},redirectTo:location.origin+'/auth/callback'}})}
  async function checkout(){
    if(!cart.length)return alert('Add to basket muna');
    const {error}=await supabase.from('mvp_orders').insert({user_id:user?.id||null,items:cart,total,payment_method:'COD'});
    alert(error?error.message:'Order placed! COD Total ₱'+total); if(!error)setCart([]);
  }
  return <div className='premium' onClickCapture={e=>{
      if(!preview) return;
      if(e.target.closest('.admin-bottom')) return;
      e.preventDefault(); e.stopPropagation();
    }}>
    {preview && <div style={{background:'#FF1744',color:'#fff',textAlign:'center',padding:10,fontWeight:900,position:'sticky',top:0,zIndex:40}}>
      👁 ADMIN PREVIEW MODE - Customer buttons locked
    </div>}
    <header className='p-top'>
      <a href='/profile' className='p-icon' style={{textDecoration:'none'}}>☰</a>
      <img key={logo} className='logo-swap' src={LOGOS[logo]} alt='Eyeberry Gold'/>
      <button className='p-icon' onClick={checkout}>🛒{cart.length>0 && <span className='p-badge'>{cart.length}</span>}</button>
    </header>
    <main className='p-wrap'>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <b>Hi, Ka-Eyeberry! 👋</b>
        {user ? <a href='/profile'>{user.email}</a> : <button onClick={google}>Sign in with Google</button>}
      </div>
      <section className='p-live' style={{marginTop:12}}>
        {live ? <><video key={live.id} ref={liveRef} src={live.video_url} autoPlay muted playsInline onEnded={()=>setVIndex(i=>i+1)} style={{width:'100%',height:'100%',objectFit:'cover'}}/><button onClick={()=>{const v=liveRef.current;if(v){v.muted=sound;v.volume=1;v.play().catch(()=>{});}setSound(!sound);}} style={{position:'absolute',bottom:12,right:12,background:'#FF1744',color:'#fff',border:0,padding:'10px 14px',borderRadius:999,fontWeight:900,zIndex:5}}>{sound?'🔊 Sound is ON':'🔇 Sound ON'}</button></> : <div className='p-live-empty'>🫐 Eyeberry GOLD</div>}
        <span className='p-live-tag'>● LIVE</span><span className='p-watch'>👁 1.2K watching {videos.length>1 ? (vIndex%videos.length)+1+'/'+videos.length : ''}</span>
      </section>
      <h1 className='p-title'>Klaro ang Paningin,</h1>
      <p className='p-sub'>with Lutein, Bilberry &amp; Eyebright</p>
      <p className='p-desc'>Para sa mas malinaw na paningin araw-araw.</p>
      <a className='p-shop' href='#shop'>Shop Now ›</a>
      <section className='p-benefits'>
        <div><span><img src='https://github.com/jorjanswebdesign/playstore-icon/blob/main/eye-health-premium-icon.png?raw=true' alt='For Eye Health'/></span>For Eye Health</div>
        <div><span><img src='https://github.com/jorjanswebdesign/playstore-icon/blob/main/lutein-premium-icon.png?raw=true' alt='With Lutein'/></span>With Lutein</div>
        <div><span><img src='https://github.com/jorjanswebdesign/playstore-icon/blob/main/bilberry-premium-icon.png?raw=true' alt='Bilberry'/></span>Bilberry</div>
        <div><span><img src='https://github.com/jorjanswebdesign/playstore-icon/blob/main/eyebright-premium-icon.png?raw=true' alt='Eyebright'/></span>Eyebright</div>
      </section>
      <div className='p-head' id='shop'><h2>Best Sellers</h2><a href='#shop'>See All ›</a></div>
      <section className='p-grid'>
        {products.map(p=><div className='p-card' key={p.id}>
          <div className='p-img'>{p.image_url ? <img src={p.image_url} alt={p.name}/> : <>Eyeberry<br/>GOLD</>}</div>
          <span className='p-best'>BEST SELLER</span>
          <h3>{p.name}</h3><p>{p.capsules} Capsules</p>
          <div className='p-price'>₱{p.price}</div>
          {p.capsules ? <p>₱{Math.round(p.price/p.capsules)} / capsule</p> : null}
          <button className='p-add' onClick={()=>setCart([...cart,p])}>🛒 Add to Basket</button>
        </div>)}
      </section>
      <section className='card' style={{marginTop:16}}>
        <h3>Basket ({cart.length})</h3>
        {cart.map((i,x)=><p key={x}>{i.name} {i.capsules}caps - ₱{i.price}</p>)}
        <h3>Total: ₱{total}</h3>
        <button className='btn' onClick={checkout}>Checkout • COD</button>
      </section>
    </main>
    {preview ? <nav className='admin-bottom'>
      <a href='/admin'>🏠<br/>Dashboard</a>
      <a href='/admin#live'>🔴<br/>Live</a>
      <a href='/admin#products'>🫐<br/>Products</a>
      <a href='/admin#orders'>🧾<br/>Orders</a>
      <a href='/?admin_preview=1'>👁<br/>View Store</a>
    </nav> : <nav className='p-bottom'>
      <a className='active' href='/'>🏠<br/>Home</a>
      <a href='#shop'>🛍️<br/>Shop</a>
      <a href='/live'>📡<br/>Live Selling</a>
      <a href='/profile'>👤<br/>Account</a>
    </nav>}
  </div>
}











