import { requireSnippySession } from '@/features/snippy/guard';
import { createFileRoute } from '@tanstack/react-router';
import { SnippetEditor } from '@/features/snippy/editor';
export const Route=createFileRoute('/snippy/new')({
 ssr:false, beforeLoad:requireSnippySession,
 head:()=>({meta:[{title:'New snippet — Snippy'},{name:'description',content:'Create a new multi-file code snippet.'},{property:'og:title',content:'New snippet — Snippy'},{property:'og:description',content:'Create a new multi-file code snippet.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <SnippetEditor {...{}}/>;}
