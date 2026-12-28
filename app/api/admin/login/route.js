import {NextResponse} from 'next/server'
export async function POST(req){const {email,password}=await req.json();
 if(email===process.env.ADMIN_EMAIL && password===process.env.ADMIN_PASSWORD){
  const r=NextResponse.json({ok:true});r.cookies.set('admin','1',{httpOnly:true,path:'/',maxAge:86400});return r}
 return NextResponse.json({ok:false},{status:401})}
