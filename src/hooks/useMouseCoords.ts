import { useEffect, useRef, useState } from 'react';

export function useMouseCoords(active = true) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);
  const latestRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!active) return;

    const handleMove = (e: MouseEvent) => {
      latestRef.current = { x: Math.round(e.clientX), y: Math.round(e.clientY) };
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(() => {
          setCoords(latestRef.current);
          frameRef.current = null;
        });
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [active]);

  return coords;
}
