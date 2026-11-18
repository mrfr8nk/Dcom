import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/features/snippy/pages';
export const Route=createFileRoute('/snippy/register')({
 head:()=>({meta:[{title:'Create an account — Snippy'},{name:'description',content:'Create a confirmed account for your code snippets.'},{property:'og:title',content:'Create an account — Snippy'},{property:'og:description',content:'Create a confirmed account for your code snippets.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'},{name:'robots',content:'noindex'}]}),
 component:Page,
});
function Page(){return <AuthPage {...{register:true}}/>;}
