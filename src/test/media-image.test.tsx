import { act, renderHook, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { useImageStatus } from '@/hooks/use-image-status';

afterEach(cleanup);

describe('Media image lifecycle', () => {
  it('finishes loading only after the image load event', () => {
    const { result } = renderHook(() => useImageStatus('/cover-one.png'));
    expect(result.current.state).toBe('loading');
    act(() => result.current.loaded());
    expect(result.current.state).toBe('ready');
  });

  it('restarts loading when the image source changes', () => {
    const { result, rerender } = renderHook(({ src }) => useImageStatus(src), { initialProps: { src: '/cover-one.png' } });
    act(() => result.current.loaded());
    expect(result.current.state).toBe('ready');
    rerender({ src: '/cover-two.png' });
    expect(result.current.state).toBe('loading');
  });

  it('ends loading with an accessible fallback when an image fails', () => {
    const { result } = renderHook(() => useImageStatus('/missing-cover.png'));
    act(() => result.current.failed());
    expect(result.current.state).toBe('error');
  });
});