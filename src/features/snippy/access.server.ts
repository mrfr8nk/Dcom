import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { filesFrom,mayRead } from './domain';
import { getCookie } from '@tanstack/react-start/server';

export async function readSnippet(request:Request,id:string,password?:string) {
  const { supabaseAdmin:admin }=await import('@/integrations/supabase/client.server');
  const { data:s }=await admin.from('snippy_snippets').select('*').eq('id',id).maybeSingle();
  if(!s) return null;
  let userId:string|null=null;
  const token=request.headers.get('authorization')?.replace(/^Bearer /,'');
  if(token) {
    const { data }=await admin.auth.getUser(token);userId=data.user?.id ?? null;
  }
  const { data:collab }=userId ? await admin.from('snippy_collaborators').select('permission').eq('snippet_id',id).eq('user_id',userId).maybeSingle():{data:null};
  let unlocked=false;
  const cookie=getCookie(`snippy_${id}`);
  if(cookie) {
    const {data:secret}=await admin.from('snippy_share_secrets').select('password_hash').eq('snippet_id',id).maybeSingle();
    unlocked=!!secret && cookie===await cookieValue(secret.password_hash,id);
  }
  if(password && s.locked) {
    const ip=request.headers.get('cf-connecting-ip')??request.headers.get('x-forwarded-for')??'unknown';
    const {data:ok}=await admin.rpc('snippy_take_limit',{k:`unlock:${id}:${ip}`,maximum:8,seconds:300});
    if(!ok) throw new Error('Too many attempts. Try again in five minutes.');
    const {data:secret}=await admin.from('snippy_share_secrets').select('*').eq('snippet_id',id).maybeSingle();
    const {hashPassword}=await import('./crypto.server');
    unlocked=!!secret && await hashPassword(password,secret.salt)===secret.password_hash;
    if(unlocked && secret) {
      const {setCookie}=await import('@tanstack/react-start/server');
      setCookie(`snippy_${id}`,await cookieValue(secret.password_hash,id),{httpOnly:true,sameSite:'lax',secure:new URL(request.url).protocol==='https:',maxAge:3600,path:'/'});
    }
  }
  if(!mayRead(s,userId,!!collab,unlocked)) return {locked:s.locked && s.visibility!=='private',id:s.id};
  return {...s,files:filesFrom(s.files),canEdit:userId===s.owner_id||collab?.permission==='edit',isOwner:userId===s.owner_id};
}
async function cookieValue(hash:string,id:string) { const key=process.env['SNIPPY_SESSION_SECRET'];if(!key) throw new Error('Sharing is not configured.');return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(`${key}:${id}:${hash}`)))).map(b=>b.toString(16).padStart(2,'0')).join(''); }

export function anonymousClient() {
  const key=process.env['SUPABASE_PUBLISHABLE_KEY'];const url=process.env['SUPABASE_URL'];if(!key||!url)throw new Error('Content service unavailable.');
  return createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const headers=new Headers(init?.headers);if(headers.get('Authorization')===`Bearer ${key}`)headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});}}});
}