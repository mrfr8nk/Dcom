import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MediaImage({ className, alt, src, onLoad, onError, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const image = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    const current = image.current;
    setState(current?.complete && current.naturalWidth > 0 ? 'ready' : 'loading');
  }, [src]);
  return <span className={cn('media-frame', `media-${state}`, className)}>
    <img {...props} ref={image} src={src} alt={alt} onLoad={event => { setState('ready'); onLoad?.(event); }} onError={event => { setState('error'); onError?.(event); }} />
    {state === 'loading' && <span className="media-shimmer" aria-hidden="true" />}
    {state === 'error' && <span className="media-unavailable" role="img" aria-label={alt ? `${alt} — image unavailable` : 'Image unavailable'}><ImageOff size={24} /></span>}
  </span>;
}