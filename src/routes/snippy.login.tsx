import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/login')({
 head:()=>({meta:[{title:'Sign in — Snippy'},{name:'description',content:'Sign in to your Snippy code workspace.'},{property:'og:title',content:'Sign in — Snippy'},{property:'og:description',content:'Sign in to your Snippy code workspace.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <AuthPage {...{}}/>;}
