import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { ArcText } from '@/components/arc-text';
import { LoaderCircle } from 'lucide-react';

const OWNER = 'darrelmucheri@gmail.com';

export const Route = createFileRoute('/auth')({
  head: () => ({ meta: [
    { title: 'Admin sign in — Darrell Mucheri' },
    { name: 'description', content: 'Private sign-in for managing the Darrell Mucheri portfolio.' },
    { property: 'og:title', content: 'Admin sign in — Darrell Mucheri' },
    { property: 'og:description', content: 'Private sign-in for managing the portfolio.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex' },
  ] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => { if (data.user) navigate({ to: '/admin', replace: true }); });
  }, [navigate]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setMsg(''); setBusy(true);
    try {
      if (mode === 'up') {
        if (email.trim().toLowerCase() !== OWNER) { setMsg('Only the site owner can create an admin account.'); return; }
        const { error } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
        if (error) setMsg(error.message); else setMsg('Check your inbox to confirm your email, then sign in.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) setMsg(error.message); else navigate({ to: '/admin', replace: true });
      }
    } finally { setBusy(false); }
  }

  async function google() {
    const result = await lovable.auth.signInWithOAuth('google', { redirect_uri: `${window.location.origin}/auth` });
    if (result.error) { setMsg('Google sign-in failed. Please try again.'); return; }
    if (result.redirected) return;
    navigate({ to: '/admin', replace: true });
  }

  return <main className="auth-page">
    <div className="auth-card">
      <Link to="/" className="text-link auth-back"><ArrowLeft size={14} /> Back to site</Link>
      <span className="service-icon"><LockKeyhole size={20} /></span>
      <h1 className="text-load">{mode === 'in' ? <>Admin <ArcText>sign in</ArcText></> : <>Create <ArcText>admin account</ArcText></>}</h1>
      <p>Manage your CV, designs, blog, projects and skills.</p>
      <Button type="button" variant="glass" className="w-full" onClick={google}>Continue with Google</Button>
      <div className="auth-divider"><span>or</span></div>
      <form onSubmit={submit} className="contact-form auth-form">
        <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required maxLength={255} /></label>
        <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} /></label>
        {msg && <p className="form-status" role="status">{msg}</p>}
        <Button type="submit" variant="mint" disabled={busy}>{busy && <LoaderCircle className="loading-spinner" />}{mode === 'in' ? 'Sign in' : 'Create account'}</Button>
      </form>
      <Button type="button" variant="link" className="auth-switch" onClick={() => { setMode(mode === 'in' ? 'up' : 'in'); setMsg(''); }}>
        {mode === 'in' ? 'First time? Create your admin account' : 'Already have an account? Sign in'}
      </Button>
    </div>
  </main>;
}
