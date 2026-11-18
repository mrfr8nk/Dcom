import { redirect } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
export async function requireSnippySession(){const {data}=await supabase.auth.getUser();if(!data.user)throw redirect({to:'/snippy/login'});}