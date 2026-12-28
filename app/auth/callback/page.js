'use client'
import {useEffect} from 'react';import {supabase} from '../../../lib/supabase'
export default function C(){useEffect(()=>{supabase.auth.exchangeCodeForSession(location.search).finally(()=>location.href='/')},[]);return <p style={{padding:20}}>Signing in...</p>}