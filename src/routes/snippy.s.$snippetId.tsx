import { createFileRoute } from '@tanstack/react-router';
import { SnippetViewer } from '@/features/snippy/viewer';
export const Route=createFileRoute('/snippy/s/$snippetId')({
 head:()=>({meta:[{title:'Code snippet — Snippy'},{name:'description',content:'Read and share code with Snippy.'},{property:'og:title',content:'Code snippet — Snippy'},{property:'og:description',content:'Read and share code with Snippy.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <SnippetViewer {...{id:Route.useParams().snippetId}}/>;}
