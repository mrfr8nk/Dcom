import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { workspaceData } from './snippy.functions';
import type { User } from '@supabase/supabase-js';

const Context=createContext<{user:User|null;ready:boolean;theme:string;toggleTheme:()=>void;workspace:ReturnType<typeof useWorkspace>}|null>(null);
function useWorkspace(user:User|null,ready:boolean) { return useQuery({queryKey:['snippy-workspace',user?.id],queryFn:()=>workspaceData(),enabled:ready&&!!user}); }
export function SnippyProvider({children}:{children:ReactNode}) {
  const [user,setUser]=useState<User|null>(null);const [ready,setReady]=useState(false);const [theme,setTheme]=useState('dark');const qc=useQueryClient();
  const workspace=useWorkspace(user,ready);
  useEffect(()=>{supabase.auth.getUser().then(({data})=>{setUser(data.user);setReady(true);});const {data}=supabase.auth.onAuthStateChange((_e,session)=>{setUser(session?.user??null);setReady(true);qc.invalidateQueries({queryKey:['snippy-workspace']});});setTheme(localStorage.getItem('snippy-theme')??'dark');return()=>data.subscription.unsubscribe();},[qc]);
  return <Context.Provider value={{user,ready,theme,toggleTheme:()=>setTheme(t=>{const next=t==='dark'?'light':'dark';localStorage.setItem('snippy-theme',next);return next;}),workspace}}>{children}</Context.Provider>;
}
export function useSnippy() {const c=useContext(Context);if(!c)throw new Error('Snippy context missing');return c;}