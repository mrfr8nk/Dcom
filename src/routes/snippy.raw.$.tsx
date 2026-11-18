import { createFileRoute } from '@tanstack/react-router';
export const Route=createFileRoute('/snippy/raw/$')({server:{handlers:{GET:async({request,params})=>{
 const parts=(params._splat??'').split('/');const id=parts.shift();const name=parts.join('/');
 if(!id||!name||name.includes('..'))return new Response('Not found',{status:404});
 const {readSnippet}=await import('@/features/snippy/access.server');const s=await readSnippet(request,id);
 if(!s||!('files'in s))return new Response('No access',{status:404});const file=s.files.find(f=>f.name===name);if(!file)return new Response('Not found',{status:404});
 return new Response(file.content,{headers:{'content-type':'text/plain; charset=utf-8','content-disposition':`inline; filename="${file.name.split('/').pop()?.replace(/[^a-zA-Z0-9._-]/g,'_')}"`,'x-content-type-options':'nosniff','cache-control':'private, no-store','content-security-policy':"default-src 'none'; sandbox"}});
}}}});
