import { requireSnippySession } from '@/features/snippy/guard';
import { createFileRoute } from '@tanstack/react-router';
import { CollectionsPage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/collections')({
 ssr:false, beforeLoad:requireSnippySession,
 head:()=>({meta:[{title:'Collections — Snippy'},{name:'description',content:'Organize your saved code into private collections.'},{property:'og:title',content:'Collections — Snippy'},{property:'og:description',content:'Organize your saved code into private collections.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <CollectionsPage {...{}}/>;}
