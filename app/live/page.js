'use client';
import {useEffect,useRef,useState} from 'react';
import {supabase} from '../../lib/supabase';
export default function Live(){
  const [videos,setVideos]=useState([]); const [products,setProducts]=useState([]); const [index,setIndex]=useState(0);
  const [muted,setMuted]=useState(true); const [showLogin,setShowLogin]=useState(false); const [basket,setBasket]=useState(0); const [flying,setFlying]=useState(null); const [catching,setCatching]=useState(false); const mutedRef=useRef(true); const ref=useRef(null); useEffect(()=>{
    const t=setInterval(()=>{
      const el=scrollRef.current; if(!el)return;
      const max=el.scrollWidth-el.clientWidth;
      if(el.scrollLeft>=max-10){el.scrollTo({left:0,behavior:'smooth'});}
      else{el.scrollBy({left:el.clientWidth-40,behavior:'smooth'});}
    },5000);
    return ()=>clearInterval(t);
  },[products]);
  function enableAudio(){mutedRef.current=false;setMuted(false);const v=ref.current;if(v){v.muted=false;v.volume=1;v.play().catch(()=>{});}}
  useEffect(()=>{(async()=>{
    let {data}=await supabase.from('mvp_live_videos').select('*')
      .eq('is_active',true).order('created_at',{ascending:true}).limit(10);
    if(!data?.length){
      const r=await supabase.from('mvp_live_videos').select('*')
        .order('created_at',{ascending:false}).limit(10);
      data=r.data;
    }
    setVideos([...(data||[])].sort(()=>Math.random()-0.5)); const pr=await supabase.from('mvp_products').select('*').eq('is_active',true); setProducts(pr.data||[]);
  })()},[]);
  
  useEffect(()=>{
    const v=ref.current; if(!v)return;
    v.muted=mutedRef.current; v.volume=1;
    v.play().catch(()=>{});
  },[index,videos]);
  const current=videos[index];
  async function buy(p){ const {data:u}=await supabase.auth.getUser(); if(!u.user){setShowLogin(true);return;}
    setFlying(p.image_url||'');
    setTimeout(()=>{setCatching(true);setBasket(b=>b+1);},720);
    setTimeout(()=>{setFlying(null);setCatching(false);},900);
    const {data}=await supabase.auth.getUser();
    await supabase.from('mvp_orders').insert({
      user_id:data.user?.id||null,items:[p],total:p.price,payment_method:'COD'});
  }
  return <main className='wrap'>
    <div style={{display:'flex',alignItems:'center',gap:10,padding:'6px 4px 12px'}}>
      <h1 style={{margin:0,fontSize:22,color:'#071A4A'}}>Eyeberry Live Selling</h1>
      <div className={catching?'live-basket catch':'live-basket'} style={{position:'relative',top:'auto',left:'auto'}}>
        <img src='https://github.com/jorjanswebdesign/playstore-icon/blob/main/yellow.png?raw=true' alt='Basket'/>
        {basket>0 && <span className='live-basket-count'>{basket}</span>}
      </div>
    </div>
    <h1>{current?.title||'Live Selling'}</h1>
    {current ? <div style={{position:'relative'}}>
      <video key={current.id} ref={ref} src={current.video_url}
        autoPlay muted playsInline controls preload='auto'
        onEnded={()=>setIndex((index+1)%videos.length)}
        style={{width:'100%',aspectRatio:'9/16',objectFit:'cover',borderRadius:16,background:'#000'}}/>
      <span style={{position:'absolute',top:12,left:12,background:'#FF1744',color:'#fff',padding:'6px 14px',borderRadius:999,fontWeight:900}}>● LIVE</span>
      {muted && <button onClick={enableAudio} style={{position:'absolute',right:12,top:12,background:'#FF1744',color:'#fff',border:0,padding:'11px 16px',borderRadius:999,fontWeight:900,zIndex:7,cursor:'pointer'}}>🔊 Sound ON</button>}
      
      {muted && <div style={{position:'absolute',bottom:64,left:'50%',transform:'translateX(-50%)',background:'rgba(0,0,0,.7)',color:'#fff',padding:'10px 16px',borderRadius:999,fontWeight:900,whiteSpace:'nowrap'}}>
        🔇 Muted - tap Sound ON
      </div>}
    
      {flying!==null && (flying
        ? <img className='flying-product' src={flying} alt=''/>
        : <div className='flying-product' style={{display:'grid',placeItems:'center',fontSize:52}}>🫐</div>)}
      <div className='live-products'><div className='live-scroll'>
        {products.map(p=>{
          const off=p.compare_price?Math.round((1-p.price/p.compare_price)*100):0;
          return <div className='live-card' key={p.id}>
            {p.image_url ? <img src={p.image_url} alt={p.name}/> : <div style={{height:86,display:'grid',placeItems:'center',background:'#EEF5FF',borderRadius:10}}>🫐</div>}
            <h4>{p.name}</h4>
            <p>{p.description||(p.capsules+' Capsules')}</p>
            
            <span className='live-price'>₱{p.price}</span>
            {p.compare_price ? <><span className='live-compare'>₱{p.compare_price}</span><span className='live-off'>{off}% OFF</span></> : null}
            <button className='live-buy' onClick={()=>buy(p)}>BUY</button>
          </div>
        })}
      </div></div>
      </div> : <div className='card'><p>No live video yet. Upload in /admin</p></div>}
    <div style={{display:'flex',gap:8,justifyContent:'center',marginTop:12}}>
      {videos.map((v,i)=><button key={v.id} onClick={()=>setIndex(i)}
        style={{width:14,height:14,borderRadius:'50%',border:0,background:i===index?'#FF1744':'#ccc'}}/>)}
    </div>
    {showLogin && <div className='login-pop-bg' onClick={()=>setShowLogin(false)}>
        <div className='login-pop' onClick={e=>e.stopPropagation()}>
          <div style={{fontSize:44}}>🛒</div>
          <h3>Login first via Google</h3>
          <p>Please login to place your order.</p>
          <a href='/login'>Continue with Google</a>
          <button onClick={()=>setShowLogin(false)}>Later</button>
        </div>
      </div>}    <nav className='bottom'>
      <a href='/'>🏠<br/>Home</a><a href='/#shop'>🛍️<br/>Shop</a>
      <a href='/live'>📡<br/>Live Selling</a><a href='/profile'>👤<br/>Account</a>
    </nav>
  </main>
}
















