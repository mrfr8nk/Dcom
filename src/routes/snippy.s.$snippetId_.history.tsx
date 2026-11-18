import { requireSnippySession } from '@/features/snippy/guard';
import { createFileRoute } from '@tanstack/react-router';
import { HistoryPage } from '@/features/snippy/history';
export const Route=createFileRoute('/snippy/s/$snippetId_/history')({
 ssr:false, beforeLoad:requireSnippySession,
 head:()=>({meta:[{title:'Revision history — Snippy'},{name:'description',content:'Review, compare and restore authorized snippet revisions.'},{property:'og:title',content:'Revision history — Snippy'},{property:'og:description',content:'Review, compare and restore authorized snippet revisions.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <HistoryPage {...{id:Route.useParams().snippetId}}/>;}
