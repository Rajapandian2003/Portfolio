import { useEffect, useRef, useState } from 'react';

export default function LazyVideo({
  src,
  poster,
  className = '',
  eager = false,
  ...props
}) {
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(eager);
  const inViewRef = useRef(eager);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    // Required for reliable muted autoplay on iOS Safari
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;
    el.setAttribute('muted', '');
    el.setAttribute('playsinline', '');
    el.setAttribute('webkit-playsinline', 'true');

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tryPlay = () => {
      if (!inViewRef.current) return;
      el.muted = true;
      el.play().catch(() => {});
    };

    const onCanPlay = () => tryPlay();
    el.addEventListener('loadeddata', onCanPlay);
    el.addEventListener('canplay', onCanPlay);

    // Fallback for iOS Low Power Mode / strict autoplay policies: resume on first touch
    const onFirstTouch = () => {
      if (inViewRef.current && el.paused) {
        el.muted = true;
        el.play().catch(() => {});
      }
    };
    window.addEventListener('touchstart', onFirstTouch, { passive: true, once: true });

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      inViewRef.current = true;
      tryPlay();
      return () => {
        el.removeEventListener('loadeddata', onCanPlay);
        el.removeEventListener('canplay', onCanPlay);
        window.removeEventListener('touchstart', onFirstTouch);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          tryPlay();
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: '300px 0px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      el.removeEventListener('loadeddata', onCanPlay);
      el.removeEventListener('canplay', onCanPlay);
      window.removeEventListener('touchstart', onFirstTouch);
    };
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldLoad) return;
    el.muted = true;
    if (el.readyState === 0) {
      el.load();
    }
    if (inViewRef.current) {
      el.play().catch(() => {});
    }
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      className={className}
      src={shouldLoad ? src : undefined}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload={eager ? 'auto' : 'metadata'}
      {...props}
    />
  );
}
