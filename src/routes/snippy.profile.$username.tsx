import { createFileRoute } from '@tanstack/react-router';
import { ExplorePage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/profile/$username')({
 head:()=>({meta:[{title:'Developer profile — Snippy'},{name:'description',content:'Explore a developer profile and public code snippets.'},{property:'og:title',content:'Developer profile — Snippy'},{property:'og:description',content:'Explore a developer profile and public code snippets.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'index,follow'}]}),
 component:Page,
});
function Page(){return <ExplorePage {...{username:Route.useParams().username}}/>;}
