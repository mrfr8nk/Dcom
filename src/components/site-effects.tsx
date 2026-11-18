import { useEffect, useRef } from 'react';
import { useLocation } from '@tanstack/react-router';

// One shared motion layer: dynamic gallery/admin content receives the same treatment as initial pages.
export function SiteEffects() {
  const { pathname } = useLocation();
  const follower = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observe = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observe.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    const discover = () => document.querySelectorAll('.reveal:not(.is-visible)').forEach(element => {
      if (reduced.matches) element.classList.add('is-visible');
      else observe.observe(element);
    });
    discover();
    const mutations = new MutationObserver(discover);
    mutations.observe(document.body, { childList: true, subtree: true });
    reduced.addEventListener('change', discover);
    return () => { observe.disconnect(); mutations.disconnect(); reduced.removeEventListener('change', discover); };
  }, [pathname]);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let targetX = 0, targetY = 0, x = 0, y = 0;
    let current: HTMLElement | null = null;
    const follow = () => {
      x += (targetX - x) * 0.16;
      y += (targetY - y) * 0.16;
      follower.current?.style.setProperty('--follow-x', `${x}px`);
      follower.current?.style.setProperty('--follow-y', `${y}px`);
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.2) frame = requestAnimationFrame(follow);
      else frame = 0;
    };
    const move = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType === 'touch') return;
      targetX = event.clientX; targetY = event.clientY;
      follower.current?.classList.add('pointer-visible');
      const interactive = event.target instanceof Element ? event.target.closest('a, button, input, textarea, select') : null;
      follower.current?.classList.toggle('pointer-active', !!interactive);
      const card = event.target instanceof Element ? event.target.closest<HTMLElement>('.project-card, .service-card, .design-tile, .skill-group, .auth-card, .admin-thumb') : null;
      if (current !== card) current?.classList.remove('pointer-within');
      current = card;
      if (card) {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
        card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
        card.classList.add('pointer-within');
      }
      if (!frame) frame = requestAnimationFrame(follow);
    };
    const leave = () => { follower.current?.classList.remove('pointer-visible'); current?.classList.remove('pointer-within'); };
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('blur', leave);
    return () => { cancelAnimationFrame(frame); document.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); window.removeEventListener('blur', leave); };
  }, []);

  return <>
    <div className="site-atmosphere" aria-hidden="true"><div className="atmosphere-grid" /><div className="glass-box box-one" /><div className="glass-box box-two" /><div className="glass-box box-three" /><div className="glass-box box-four" /></div>
    <div className="pointer-box" ref={follower} aria-hidden="true"><i /><i /><i /><i /></div>
  </>;
}