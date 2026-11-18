import { createFileRoute } from '@tanstack/react-router';
import { SnippetViewer } from '@/features/snippy/viewer';
export const Route=createFileRoute('/snippy/embed/$snippetId')({
 head:()=>({meta:[{title:'Embedded code — Snippy'},{name:'description',content:'Permission-checked code embedding from Snippy.'},{property:'og:title',content:'Embedded code — Snippy'},{property:'og:description',content:'Permission-checked code embedding from Snippy.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <SnippetViewer {...{id:Route.useParams().snippetId,embed:true}}/>;}
