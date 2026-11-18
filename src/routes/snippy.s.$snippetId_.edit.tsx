import { requireSnippySession } from '@/features/snippy/guard';
import { createFileRoute } from '@tanstack/react-router';
import { SnippetEditor } from '@/features/snippy/editor';
export const Route=createFileRoute('/snippy/s/$snippetId_/edit')({
 ssr:false, beforeLoad:requireSnippySession,
 head:()=>({meta:[{title:'Edit snippet — Snippy'},{name:'description',content:'Edit your snippet in the multi-file code workspace.'},{property:'og:title',content:'Edit snippet — Snippy'},{property:'og:description',content:'Edit your snippet in the multi-file code workspace.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <SnippetEditor {...{id:Route.useParams().snippetId}}/>;}
