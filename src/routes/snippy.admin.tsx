import { requireSnippySession } from '@/features/snippy/guard';
import { createFileRoute } from '@tanstack/react-router';
import { AdminPage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/admin')({
 ssr:false, beforeLoad:requireSnippySession,
 head:()=>({meta:[{title:'Moderation — Snippy'},{name:'description',content:'Private Snippy moderation tools for authorized administrators.'},{property:'og:title',content:'Moderation — Snippy'},{property:'og:description',content:'Private Snippy moderation tools for authorized administrators.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <AdminPage {...{}}/>;}
