import type { ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useImageStatus } from '@/hooks/use-image-status';

export function MediaImage({ className, alt, src, onLoad, onError, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const { image, state, loaded, failed } = useImageStatus(src);
  return <span className={cn('media-frame', `media-${state}`, className)}>
    <img {...props} ref={image} src={src} alt={alt} onLoad={event => { loaded(); onLoad?.(event); }} onError={event => { failed(); onError?.(event); }} />
    {state === 'loading' && <span className="media-shimmer" aria-hidden="true" />}
    {state === 'error' && <span className="media-unavailable" role="img" aria-label={alt ? `${alt} — image unavailable` : 'Image unavailable'}><ImageOff size={24} /></span>}
  </span>;
}