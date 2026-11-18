import { createFileRoute } from '@tanstack/react-router';
import { ExplorePage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/explore')({
 head:()=>({meta:[{title:'Explore code — Snippy'},{name:'description',content:'Discover public snippets from the developer community.'},{property:'og:title',content:'Explore code — Snippy'},{property:'og:description',content:'Discover public snippets from the developer community.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'index,follow'}]}),
 component:Page,
});
function Page(){return <ExplorePage {...{}}/>;}
