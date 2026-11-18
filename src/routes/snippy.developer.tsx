import { requireSnippySession } from '@/features/snippy/guard';
import { createFileRoute } from '@tanstack/react-router';
import { DeveloperPage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/developer')({
 ssr:false, beforeLoad:requireSnippySession,
 head:()=>({meta:[{title:'Developer tools — Snippy'},{name:'description',content:'Import public GitHub Gists into your private code workspace.'},{property:'og:title',content:'Developer tools — Snippy'},{property:'og:description',content:'Import public GitHub Gists into your private code workspace.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <DeveloperPage {...{}}/>;}
