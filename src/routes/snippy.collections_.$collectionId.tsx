import { requireSnippySession } from '@/features/snippy/guard';
import { createFileRoute } from '@tanstack/react-router';
import { CollectionsPage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/collections_/$collectionId')({
 ssr:false, beforeLoad:requireSnippySession,
 head:()=>({meta:[{title:'Collection — Snippy'},{name:'description',content:'Read snippets in your private code collection.'},{property:'og:title',content:'Collection — Snippy'},{property:'og:description',content:'Read snippets in your private code collection.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <CollectionsPage {...{id:Route.useParams().collectionId}}/>;}
