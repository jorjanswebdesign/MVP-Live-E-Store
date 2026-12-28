import {createClient} from '@supabase/supabase-js'
export const supabase=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL||'https://placeholder.supabase.co',process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||'placeholder')
export const PRODUCTS=[{id:1,name:'Eyeberry Gold with Lutein',capsules:30,price:840,compare_price:1050},{id:2,name:'Eyeberry Gold with Lutein',capsules:60,price:1600,compare_price:2100},{id:3,name:'Eyeberry Gold Family Pack',capsules:90,price:2100,compare_price:2520}]
