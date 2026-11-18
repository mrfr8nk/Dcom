import { requireSnippySession } from '@/features/snippy/guard';
import { createFileRoute } from '@tanstack/react-router';
import { DashboardPage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/dashboard')({
 ssr:false, beforeLoad:requireSnippySession,
 head:()=>({meta:[{title:'Your workspace — Snippy'},{name:'description',content:'Manage your code library, stars, bookmarks and notifications.'},{property:'og:title',content:'Your workspace — Snippy'},{property:'og:description',content:'Manage your code library, stars, bookmarks and notifications.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <DashboardPage {...{}}/>;}
