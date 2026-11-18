import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { supabase } from '@/integrations/supabase/client';
import { SiteLoading } from '@/components/site-loading';

export const Route = createFileRoute('/_authenticated')({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: '/auth' });
  },
  component: () => <Outlet />,
  pendingComponent: () => <SiteLoading view="admin" />,
  pendingMs: 150,
});
