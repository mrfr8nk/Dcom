import { requireSnippySession } from '@/features/snippy/guard';
import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/settings')({
 ssr:false, beforeLoad:requireSnippySession,
 head:()=>({meta:[{title:'Settings — Snippy'},{name:'description',content:'Manage your developer profile and Snippy preferences.'},{property:'og:title',content:'Settings — Snippy'},{property:'og:description',content:'Manage your developer profile and Snippy preferences.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <SettingsPage {...{}}/>;}
