import { useEffect, useRef, useState } from 'react';

export function useImageStatus(src: string | undefined) {
  const image = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    const current = image.current;
    setState(current?.complete && current.naturalWidth > 0 ? 'ready' : 'loading');
  }, [src]);
  return { image, state, loaded: () => setState('ready'), failed: () => setState('error') };
}