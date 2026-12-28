'use client';
import {supabase} from '../../lib/supabase';
export default function Login(){
  async function google(){
    await supabase.auth.signInWithOAuth({
      provider:'google',options:{queryParams:{prompt:'select_account'},redirectTo: window.location.origin + '/auth/callback'}
    });
  }
  return <main className='wrap'>
    <h1>Customer Login</h1>
    <div className='card'>
      <p>Login with Google to order faster and track your orders.</p>
      <button onClick={google} style={{width:'100%',padding:16,fontSize:18}}>
        Continue with Google
      </button>
    </div>
  </main>
}

