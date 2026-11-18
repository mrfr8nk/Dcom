import { createFileRoute } from '@tanstack/react-router';
import { ExplorePage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/')({
 head:()=>({meta:[{title:'Snippy — Code worth sharing.'},{name:'description',content:'Discover public code snippets and build your own multi-file code library.'},{property:'og:title',content:'Snippy — Code worth sharing.'},{property:'og:description',content:'Discover public code snippets and build your own multi-file code library.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'index,follow'}]}),
 component:Page,
});
function Page(){return <ExplorePage {...{}}/>;}
